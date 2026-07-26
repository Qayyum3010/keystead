import type { Request, Response } from "express";
import { z } from "zod";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "../lib/supabase";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";

/**
 * Stub for tenant invite generation, called from full lease creation logic in Phase 4.
 * Creates (or reuses) a Supabase Auth + Prisma user for the tenant email, unconfirmed
 * until they accept via /auth/accept-invite (3.8.1).
 */
export async function generateTenantInvite(email: string, fullName: string) {
  let tenant = await prisma.user.findUnique({ where: { email } });

  if (!tenant) {
    const tempPassword = randomUUID();
    const { data: authData, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: tempPassword,
      email_confirm: false,
    });

    if (error || !authData.user) {
      throw new Error(`Failed to create tenant invite user: ${error?.message}`);
    }

    tenant = await prisma.user.create({
      data: {
        id: authData.user.id,
        email,
        passwordHash: "managed-by-supabase-auth",
        fullName,
        role: "TENANT",
        emailVerified: false,
      },
    });
  }

  // TODO (Phase 10): send real invite email via Resend
  console.log(`[INVITE STUB] Would email ${email} a tenant invite/accept link`);

  return tenant;
}

export const createLeaseSchema = z.object({
  unitId: z.string().min(1),
  tenantEmail: z.string().email(),
  tenantFullName: z.string().min(1),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  rentAmount: z.number().positive(),
  depositAmount: z.number().min(0).optional(),
  rentDueDay: z.number().int().min(1).max(31),
  lateFeeType: z.enum(["NONE", "FLAT", "PERCENT"]).default("NONE"),
  lateFeeAmount: z.number().min(0).optional(),
  gracePeriodDays: z.number().int().min(0).default(0),
});

export async function createLease(req: Request, res: Response) {
  const user = req.user!;
  const data = req.body as z.infer<typeof createLeaseSchema>;

  const unit = await prisma.unit.findUnique({ where: { id: data.unitId } });
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  const existingActiveLease = await prisma.lease.findFirst({
    where: { unitId: data.unitId, status: "ACTIVE" },
  });
  if (existingActiveLease) {
    return res.status(409).json({ error: "This unit already has an active lease" });
  }

  if (data.endDate <= data.startDate) {
    return res.status(400).json({ error: "endDate must be after startDate" });
  }

  const tenant = await generateTenantInvite(data.tenantEmail, data.tenantFullName);

  const lease = await prisma.lease.create({
    data: {
      unitId: data.unitId,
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
    where: { id: data.unitId },
    data: { status: "OCCUPIED" },
  });

  return res.status(201).json({ lease });
}

// ── Access helper shared by list/detail/update/terminate ────
// A user may act on a lease if they have property access to the lease's
// unit's property, OR if they are the tenant on the lease itself.
async function userHasLeaseAccess(
  user: { id: string; role: string },
  leaseUnitId: string,
  leaseTenantId: string,
): Promise<boolean> {
  if (user.role === "TENANT") {
    return user.id === leaseTenantId;
  }
  const unit = await prisma.unit.findUnique({
    where: { id: leaseUnitId },
    select: { propertyId: true },
  });
  if (!unit) return false;
  return userHasPropertyAccess(user, unit.propertyId);
}

// ── List (4.3.2) — GET /leases?propertyId=&unitId=&status= ──

export const listLeasesQuerySchema = z.object({
  propertyId: z.string().optional(),
  unitId: z.string().optional(),
  status: z.enum(["ACTIVE", "EXPIRED", "TERMINATED"]).optional(),
});

export async function listLeases(req: Request, res: Response) {
  const user = req.user!;
  const query = listLeasesQuerySchema.parse(req.query);

  if (user.role === "TENANT") {
    const leases = await prisma.lease.findMany({
      where: {
        tenantId: user.id,
        ...(query.status && { status: query.status }),
      },
      orderBy: { createdAt: "desc" },
    });
    return res.json({ leases });
  }

  // Landlord / PM: scope to properties they have access to.
  const accessibleUnitWhere = query.propertyId ? { propertyId: query.propertyId } : {};

  const units = await prisma.unit.findMany({
    where: accessibleUnitWhere,
    select: { id: true, propertyId: true },
  });

  const allowedUnitIds: string[] = [];
  for (const unit of units) {
    if (await userHasPropertyAccess(user, unit.propertyId)) {
      allowedUnitIds.push(unit.id);
    }
  }

  const leases = await prisma.lease.findMany({
    where: {
      unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
      ...(query.status && { status: query.status }),
    },
    orderBy: { createdAt: "desc" },
  });

  // If a specific unitId was requested, still enforce access on that unit.
  if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
    const unit = await prisma.unit.findUnique({ where: { id: query.unitId } });
    const hasAccess = unit ? await userHasPropertyAccess(user, unit.propertyId) : false;
    if (!hasAccess) {
      return res.status(403).json({ error: "You do not have access to this unit" });
    }
  }

  return res.json({ leases });
}

// ── Detail (4.3.2) — GET /leases/:id ─────────────────────────

export async function getLease(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const lease = await prisma.lease.findUnique({ where: { id } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  return res.json({ lease });
}

// ── Update (4.3.3) — PATCH /leases/:id ───────────────────────
// Tenants may not update lease terms; only landlord/PM with property access.

export const updateLeaseSchema = z.object({
  rentAmount: z.number().positive().optional(),
  depositAmount: z.number().min(0).optional(),
  rentDueDay: z.number().int().min(1).max(31).optional(),
  lateFeeType: z.enum(["NONE", "FLAT", "PERCENT"]).optional(),
  lateFeeAmount: z.number().min(0).optional(),
  gracePeriodDays: z.number().int().min(0).optional(),
  endDate: z.coerce.date().optional(),
  auditNote: z.string().min(1),
});

export async function updateLease(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { auditNote, ...data } = req.body as z.infer<typeof updateLeaseSchema>;

  const lease = await prisma.lease.findUnique({ where: { id } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot update lease terms" });
  }

  const unit = await prisma.unit.findUnique({ where: { id: lease.unitId } });
  const hasAccess = unit ? await userHasPropertyAccess(user, unit.propertyId) : false;
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  const updated = await prisma.lease.update({ where: { id }, data });

  // Audit note is logged for now; Section 16 already flags there's no
  // dedicated audit_log table yet in the schema — this stores it in
  // server logs rather than losing it silently. Flagging as a known gap.
  console.log(`[AUDIT] Lease ${id} updated by ${user.id} (${user.role}): ${auditNote}`);

  return res.json({ lease: updated });
}

// ── Terminate (4.3.4) — POST /leases/:id/terminate ───────────

export async function terminateLease(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const lease = await prisma.lease.findUnique({ where: { id } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot terminate leases" });
  }

  const unit = await prisma.unit.findUnique({ where: { id: lease.unitId } });
  const hasAccess = unit ? await userHasPropertyAccess(user, unit.propertyId) : false;
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  if (lease.status !== "ACTIVE") {
    return res.status(400).json({ error: "Only an active lease can be terminated" });
  }

  const updated = await prisma.lease.update({
    where: { id },
    data: { status: "TERMINATED" },
  });

  await prisma.unit.update({
    where: { id: lease.unitId },
    data: { status: "VACANT" },
  });

  return res.json({ lease: updated });
}

// ── Renew (4.3.5) — POST /leases/:id/renew ───────────────────

export const renewLeaseSchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  rentAmount: z.number().positive().optional(),
  depositAmount: z.number().min(0).optional(),
  rentDueDay: z.number().int().min(1).max(31).optional(),
  lateFeeType: z.enum(["NONE", "FLAT", "PERCENT"]).optional(),
  lateFeeAmount: z.number().min(0).optional(),
  gracePeriodDays: z.number().int().min(0).optional(),
});

export async function renewLease(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const data = req.body as z.infer<typeof renewLeaseSchema>;

  const oldLease = await prisma.lease.findUnique({ where: { id } });
  if (!oldLease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot renew leases" });
  }

  const unit = await prisma.unit.findUnique({ where: { id: oldLease.unitId } });
  const hasAccess = unit ? await userHasPropertyAccess(user, unit.propertyId) : false;
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  if (oldLease.status !== "ACTIVE") {
    return res.status(400).json({ error: "Only an active lease can be renewed" });
  }

  if (data.endDate <= data.startDate) {
    return res.status(400).json({ error: "endDate must be after startDate" });
  }

  const [, newLease] = await prisma.$transaction([
    prisma.lease.update({ where: { id: oldLease.id }, data: { status: "EXPIRED" } }),
    prisma.lease.create({
      data: {
        unitId: oldLease.unitId,
        tenantId: oldLease.tenantId,
        startDate: data.startDate,
        endDate: data.endDate,
        rentAmount: data.rentAmount ?? oldLease.rentAmount,
        depositAmount: data.depositAmount ?? oldLease.depositAmount ?? undefined,
        rentDueDay: data.rentDueDay ?? oldLease.rentDueDay,
        lateFeeType: data.lateFeeType ?? oldLease.lateFeeType,
        lateFeeAmount: data.lateFeeAmount ?? oldLease.lateFeeAmount ?? undefined,
        gracePeriodDays: data.gracePeriodDays ?? oldLease.gracePeriodDays,
        status: "ACTIVE",
      },
    }),
  ]);

  return res.status(201).json({ lease: newLease, previousLeaseId: oldLease.id });
}
