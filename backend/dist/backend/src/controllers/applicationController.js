"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertApplicationSchema = exports.updateApplicationStatusSchema = exports.listApplicationsQuerySchema = exports.submitApplicationSchema = exports.generateApplicationLinkSchema = void 0;
exports.generateApplicationLink = generateApplicationLink;
exports.getPublicApplication = getPublicApplication;
exports.submitApplication = submitApplication;
exports.listApplications = listApplications;
exports.updateApplicationStatus = updateApplicationStatus;
exports.convertApplicationToLease = convertApplicationToLease;
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const propertyAccessService_1 = require("../services/propertyAccessService");
const leaseController_1 = require("./leaseController");
const pdfService_1 = require("../services/pdfService");
const storageService_1 = require("../services/storageService");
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
async function getUnitForApply(unitId) {
    return prisma_1.prisma.unit.findUnique({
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
exports.generateApplicationLinkSchema = zod_1.z.object({
    unitId: zod_1.z.string().min(1),
});
async function generateApplicationLink(req, res) {
    const user = req.user;
    const { unitId } = req.body;
    const unit = await getUnitForApply(unitId);
    if (!unit) {
        return res.status(404).json({ error: "Unit not found" });
    }
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
    res.json({ applicationUrl: `${frontendUrl}/apply/${unit.id}`, token: unit.id });
}
// ── Public application view (no auth) — GET /public/apply/:token ────────
async function getPublicApplication(req, res) {
    const { token } = req.params;
    const unit = await getUnitForApply(token);
    if (!unit) {
        return res.status(404).json({ error: "Application link not found" });
    }
    res.json({ unit });
}
// ── Public application submission (no auth) — POST /public/apply/:token ──
exports.submitApplicationSchema = zod_1.z.object({
    applicantName: zod_1.z.string().min(1),
    applicantEmail: zod_1.z.string().email(),
    applicantPhone: zod_1.z.string().optional(),
    employmentInfo: zod_1.z.string().optional(),
    income: zod_1.z.number().min(0).optional(),
    priorAddress: zod_1.z.string().optional(),
    references: zod_1.z.unknown().optional(),
});
async function submitApplication(req, res) {
    const { token } = req.params;
    const data = req.body;
    const unit = await getUnitForApply(token);
    if (!unit) {
        return res.status(404).json({ error: "Application link not found" });
    }
    const application = await prisma_1.prisma.rentalApplication.create({
        data: {
            unitId: unit.id,
            applicantName: data.applicantName,
            applicantEmail: data.applicantEmail,
            applicantPhone: data.applicantPhone,
            employmentInfo: data.employmentInfo,
            income: data.income,
            priorAddress: data.priorAddress,
            references: data.references,
        },
    });
    res.status(201).json({ application });
}
// ── List applications (Landlord/PM) — GET /applications?status=&unitId= ──
exports.listApplicationsQuerySchema = zod_1.z.object({
    status: zod_1.z.enum(["PENDING", "APPROVED", "REJECTED"]).optional(),
    unitId: zod_1.z.string().optional(),
});
async function listApplications(req, res) {
    const user = req.user;
    const query = exports.listApplicationsQuerySchema.parse(req.query);
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const units = await prisma_1.prisma.unit.findMany({
        where: query.unitId ? { id: query.unitId } : {},
        select: { id: true, propertyId: true },
    });
    const allowedUnitIds = [];
    for (const unit of units) {
        if (await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId)) {
            allowedUnitIds.push(unit.id);
        }
    }
    if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
        return res.status(403).json({ error: "You do not have access to this unit" });
    }
    const applications = await prisma_1.prisma.rentalApplication.findMany({
        where: {
            unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
            ...(query.status && { status: query.status }),
        },
        orderBy: { createdAt: "desc" },
    });
    res.json({ applications });
}
async function getApplicationWithAccessCheck(applicationId, user) {
    const application = await prisma_1.prisma.rentalApplication.findUnique({
        where: { id: applicationId },
        include: { unit: { select: { propertyId: true } } },
    });
    if (!application)
        return { application: null, hasAccess: false };
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, application.unit.propertyId);
    return { application, hasAccess };
}
// ── Update application status (Landlord/PM) — PATCH /applications/:id/status ──
exports.updateApplicationStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(["APPROVED", "REJECTED"]),
});
async function updateApplicationStatus(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { status } = req.body;
    const { application, hasAccess } = await getApplicationWithAccessCheck(id, user);
    if (!application || !hasAccess) {
        return res.status(404).json({ error: "Application not found" });
    }
    const updated = await prisma_1.prisma.rentalApplication.update({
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
exports.convertApplicationSchema = zod_1.z.object({
    startDate: zod_1.z.coerce.date(),
    endDate: zod_1.z.coerce.date(),
    rentAmount: zod_1.z.number().positive(),
    depositAmount: zod_1.z.number().min(0).optional(),
    rentDueDay: zod_1.z.number().int().min(1).max(31),
    lateFeeType: zod_1.z.enum(["NONE", "FLAT", "PERCENT"]).default("NONE"),
    lateFeeAmount: zod_1.z.number().min(0).optional(),
    gracePeriodDays: zod_1.z.number().int().min(0).default(0),
});
async function convertApplicationToLease(req, res) {
    const user = req.user;
    const { id } = req.params;
    const data = req.body;
    const { application, hasAccess } = await getApplicationWithAccessCheck(id, user);
    if (!application || !hasAccess) {
        return res.status(404).json({ error: "Application not found" });
    }
    if (application.status !== "APPROVED") {
        return res
            .status(400)
            .json({ error: "Only an APPROVED application can be converted to a lease" });
    }
    const existingActiveLease = await prisma_1.prisma.lease.findFirst({
        where: { unitId: application.unitId, status: "ACTIVE" },
    });
    if (existingActiveLease) {
        return res.status(409).json({ error: "This unit already has an active lease" });
    }
    if (data.endDate <= data.startDate) {
        return res.status(400).json({ error: "endDate must be after startDate" });
    }
    const tenant = await (0, leaseController_1.generateTenantInvite)(application.applicantEmail, application.applicantName);
    const lease = await prisma_1.prisma.lease.create({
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
    await prisma_1.prisma.unit.update({
        where: { id: application.unitId },
        data: { status: "OCCUPIED" },
    });
    // Generate/store the lease PDF directly here rather than importing a
    // private helper from leaseController — mirrors the pattern, doesn't
    // couple the two controllers. Same fail-soft try/catch as createLease.
    let documentPath = null;
    try {
        const leaseWithDetails = await prisma_1.prisma.lease.findUnique({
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
            const pdfBytes = await (0, pdfService_1.generateLeasePdf)({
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
            await (0, storageService_1.uploadBuffer)("lease-documents", documentPath, pdfBytes, "application/pdf");
            await prisma_1.prisma.lease.update({
                where: { id: lease.id },
                data: { leaseDocumentUrl: documentPath },
            });
        }
    }
    catch (err) {
        console.error(`[convertApplicationToLease] Lease PDF generation failed for lease ${lease.id}:`, err);
    }
    res.status(201).json({
        lease: documentPath ? { ...lease, leaseDocumentUrl: documentPath } : lease,
        applicationId: application.id,
    });
}
