// backend/src/controllers/applicationController.ts
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";
import { generateTenantInvite } from "./leaseController";
import { generateLeasePdf } from "../services/pdfService";
import { uploadBuffer } from "../services/storageService";

/**
 * NO DEDICATED TOKEN TABLE EXISTS IN THE SCHEMA. Section 7 calls for a
 * "tokenized apply link" but there's no rental_application_link (or
 * similar) table/column to store an opaque token against a unit — building
 * one would mean inventing a new table not currently in scope. Following
 * the same pattern already flagged for listings creation (4.20.1): the
 * unit's own id (already an opaque UUID) is used directly as the "token".
 * This is NOT the same as a real single-use/expiring application token —
 * flagged as a schema gap in Known Issues, not silently treated as
 * equivalent security.
 */

async function getUnitForApply(unitId: string) {
  return prisma.unit.findUnique({
    where: { id: unitId },
    select: {
      id: true,
      unitNumber: true,
      bedrooms: true,
      bathrooms: true,
      sqft: true,
      baseRent: true,
      propertyId: true,
      property: { select: { name: true, addressLine1: true, city: true, state: true } },
    },
  });
}

// ── Generate application link (Landlord/PM) — POST /applications/generate-link ──
// Deviation from Section 7's literal POST /units/:unitId/application-link,
// same reasoning as listings' creation-route deviation: units.ts isn't
// available in this session to safely add a route to it.

export const generateApplicationLinkSchema = z.object({
  unitId: z.string().min(1),
});

export async function generateApplicationLink(req: Request, res: Response) {
  const user = req.user!;
  const { unitId } = req.body as z.infer<typeof generateApplicationLinkSchema>;

  const unit = await getUnitForApply(unitId);
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
  res.json({ applicationUrl: `${frontendUrl}/apply/${unit.id}`, token: unit.id });
}

// ── Public application view (no auth) — GET /public/apply/:token ────────

export async function getPublicApplication(req: Request, res: Response) {
  const { token } = req.params;

  const unit = await getUnitForApply(token);
  if (!unit) {
    return res.status(404).json({ error: "Application link not found" });
  }

  res.json({ unit });
}

// ── Public application submission (no auth) — POST /public/apply/:token ──

export const submitApplicationSchema = z.object({
  applicantName: z.string().min(1),
  applicantEmail: z.string().email(),
  applicantPhone: z.string().optional(),
  employmentInfo: z.string().optional(),
  income: z.number().min(0).optional(),
  priorAddress: z.string().optional(),
  references: z.unknown().optional(),
});

export async function submitApplication(req: Request, res: Response) {
  const { token } = req.params;
  const data = req.body as z.infer<typeof submitApplicationSchema>;

  const unit = await getUnitForApply(token);
  if (!unit) {
    return res.status(404).json({ error: "Application link not found" });
  }

  const application = await prisma.rentalApplication.create({
    data: {
      unitId: unit.id,
      applicantName: data.applicantName,
      applicantEmail: data.applicantEmail,
      applicantPhone: data.applicantPhone,
      employmentInfo: data.employmentInfo,
      income: data.income,
      priorAddress: data.priorAddress,
      references: data.references as never,
    },
  });

  res.status(201).json({ application });
}

// ── List applications (Landlord/PM) — GET /applications?status=&unitId= ──

export const listApplicationsQuerySchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
  unitId: z.string().optional(),
});

export async function listApplications(req: Request, res: Response) {
  const user = req.user!;
  const query = listApplicationsQuerySchema.parse(req.query);

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  const units = await prisma.unit.findMany({
    where: query.unitId ? { id: query.unitId } : {},
    select: { id: true, propertyId: true },
  });

  const allowedUnitIds: string[] = [];
  for (const unit of units) {
    if (await userHasPropertyAccess(user, unit.propertyId)) {
      allowedUnitIds.push(unit.id);
    }
  }

  if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
    return res.status(403).json({ error: "You do not have access to this unit" });
  }

  const applications = await prisma.rentalApplication.findMany({
    where: {
      unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
      ...(query.status && { status: query.status }),
    },
    include: {
      unit: {
        select: {
          id: true,
          unitNumber: true,
          property: { select: { id: true, name: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({ applications });
}

async function getApplicationWithAccessCheck(
  applicationId: string,
  user: { id: string; role: string },
) {
  const application = await prisma.rentalApplication.findUnique({
    where: { id: applicationId },
    include: { unit: { select: { propertyId: true } } },
  });
  if (!application) return { application: null, hasAccess: false };
  const hasAccess = await userHasPropertyAccess(user, application.unit.propertyId);
  return { application, hasAccess };
}

// ── Update application status (Landlord/PM) — PATCH /applications/:id/status ──

export const updateApplicationStatusSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED"]),
});

export async function updateApplicationStatus(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { status } = req.body as z.infer<typeof updateApplicationStatusSchema>;

  const { application, hasAccess } = await getApplicationWithAccessCheck(id, user);
  if (!application || !hasAccess) {
    return res.status(404).json({ error: "Application not found" });
  }

  const updated = await prisma.rentalApplication.update({
    where: { id },
    data: { status, reviewedBy: user.id },
  });

  res.json({ application: updated });
}

// ── Convert to lease (Landlord/PM) — POST /applications/:id/convert-to-lease ──
// Application must already be APPROVED. Creates (or reuses) a tenant user
// for the applicant, then creates a Lease exactly like leaseController's
// createLease does, including PDF generation. Note: there is no
// "CONVERTED" value in ApplicationStatus (PENDING/APPROVED/REJECTED only)
// — the application row stays APPROVED after conversion. Flagged as a
// schema gap (Known Issues) rather than silently overloading REJECTED or
// inventing an enum value not in the migrated schema.

export const convertApplicationSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  rentAmount: z.number().positive(),
  depositAmount: z.number().min(0).optional(),
  rentDueDay: z.number().int().min(1).max(31),
  lateFeeType: z.enum(["NONE", "FLAT", "PERCENT"]).default("NONE"),
  lateFeeAmount: z.number().min(0).optional(),
  gracePeriodDays: z.number().int().min(0).default(0),
});

export async function convertApplicationToLease(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const data = req.body as z.infer<typeof convertApplicationSchema>;

  const { application, hasAccess } = await getApplicationWithAccessCheck(id, user);
  if (!application || !hasAccess) {
    return res.status(404).json({ error: "Application not found" });
  }

  if (application.status !== "APPROVED") {
    return res
      .status(400)
      .json({ error: "Only an APPROVED application can be converted to a lease" });
  }

  const existingActiveLease = await prisma.lease.findFirst({
    where: { unitId: application.unitId, status: "ACTIVE" },
  });
  if (existingActiveLease) {
    return res.status(409).json({ error: "This unit already has an active lease" });
  }

  if (data.endDate <= data.startDate) {
    return res.status(400).json({ error: "endDate must be after startDate" });
  }

  const tenant = await generateTenantInvite(
    application.applicantEmail,
    application.applicantName,
  );

  const lease = await prisma.lease.create({
    data: {
      unitId: application.unitId,
      tenantId: tenant.id,
      startDate: data.startDate,
      endDate: data.endDate,
      rentAmount: data.rentAmount,
      depositAmount: data.depositAmount,
      rentDueDay: data.rentDueDay,
      lateFeeType: data.lateFeeType,
      lateFeeAmount: data.lateFeeAmount,
      gracePeriodDays: data.gracePeriodDays,
      status: "ACTIVE",
    },
  });

  await prisma.unit.update({
    where: { id: application.unitId },
    data: { status: "OCCUPIED" },
  });

  // Generate/store the lease PDF directly here rather than importing a
  // private helper from leaseController — mirrors the pattern, doesn't
  // couple the two controllers. Same fail-soft try/catch as createLease.
  let documentPath: string | null = null;
  try {
    const leaseWithDetails = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: {
        tenant: { select: { fullName: true } },
        unit: {
          select: {
            unitNumber: true,
            property: {
              select: { name: true, addressLine1: true, city: true, state: true },
            },
          },
        },
      },
    });
    if (leaseWithDetails) {
      const pdfBytes = await generateLeasePdf({
        leaseId: leaseWithDetails.id,
        tenantName: leaseWithDetails.tenant.fullName,
        propertyName: leaseWithDetails.unit.property.name,
        propertyAddress: `${leaseWithDetails.unit.property.addressLine1}, ${leaseWithDetails.unit.property.city}, ${leaseWithDetails.unit.property.state}`,
        unitNumber: leaseWithDetails.unit.unitNumber,
        startDate: leaseWithDetails.startDate,
        endDate: leaseWithDetails.endDate,
        rentAmount: Number(leaseWithDetails.rentAmount),
        depositAmount: leaseWithDetails.depositAmount
          ? Number(leaseWithDetails.depositAmount)
          : null,
        rentDueDay: leaseWithDetails.rentDueDay,
        lateFeeType: leaseWithDetails.lateFeeType,
        lateFeeAmount: leaseWithDetails.lateFeeAmount
          ? Number(leaseWithDetails.lateFeeAmount)
          : null,
        gracePeriodDays: leaseWithDetails.gracePeriodDays,
      });
      documentPath = `${lease.id}.pdf`;
      await uploadBuffer("lease-documents", documentPath, pdfBytes, "application/pdf");
      await prisma.lease.update({
        where: { id: lease.id },
        data: { leaseDocumentUrl: documentPath },
      });
    }
  } catch (err) {
    console.error(
      `[convertApplicationToLease] Lease PDF generation failed for lease ${lease.id}:`,
      err,
    );
  }

  res.status(201).json({
    lease: documentPath ? { ...lease, leaseDocumentUrl: documentPath } : lease,
    applicationId: application.id,
  });
}

// ── Get single application (Landlord/PM) — GET /applications/:id ────────
// Didn't exist — listApplications and the status/convert endpoints were
// the only ways to touch an application. ApplicationDetail needs a direct
// fetch (e.g. after a page refresh with only the id in the URL).

export async function getApplication(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const { application, hasAccess } = await getApplicationWithAccessCheck(id, user);
  if (!application || !hasAccess) {
    return res.status(404).json({ error: "Application not found" });
  }

  const withUnit = await prisma.rentalApplication.findUnique({
    where: { id },
    include: {
      unit: {
        select: {
          id: true,
          unitNumber: true,
          property: { select: { id: true, name: true } },
        },
      },
    },
  });

  res.json({ application: withUnit });
}
