"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renewLeaseSchema = exports.updateLeaseSchema = exports.listLeasesQuerySchema = exports.createLeaseSchema = void 0;
exports.generateTenantInvite = generateTenantInvite;
exports.createLease = createLease;
exports.listLeases = listLeases;
exports.getLease = getLease;
exports.getLeaseDocument = getLeaseDocument;
exports.updateLease = updateLease;
exports.terminateLease = terminateLease;
exports.renewLease = renewLease;
const zod_1 = require("zod");
const crypto_1 = require("crypto");
const supabase_1 = require("../lib/supabase");
const prisma_1 = require("../lib/prisma");
const propertyAccessService_1 = require("../services/propertyAccessService");
const pdfService_1 = require("../services/pdfService");
const storageService_1 = require("../services/storageService");
const LEASE_DOCUMENTS_BUCKET = "lease-documents";
/**
 * Stub for tenant invite generation, called from full lease creation logic in Phase 4.
 * Creates (or reuses) a Supabase Auth + Prisma user for the tenant email, unconfirmed
 * until they accept via /auth/accept-invite (3.8.1).
 */
async function generateTenantInvite(email, fullName) {
    let tenant = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!tenant) {
        const tempPassword = (0, crypto_1.randomUUID)();
        const { data: authData, error } = await supabase_1.supabaseAdmin.auth.admin.createUser({
            email,
            password: tempPassword,
            email_confirm: false,
        });
        if (error || !authData.user) {
            throw new Error(`Failed to create tenant invite user: ${error?.message}`);
        }
        tenant = await prisma_1.prisma.user.create({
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
/**
 * Generates a lease PDF for the given lease (with property/unit/tenant
 * details loaded), uploads it to the private lease-documents bucket at
 * `${lease.id}.pdf` (upsert — safe to call again for the same lease id),
 * and persists the storage path on Lease.leaseDocumentUrl.
 *
 * NOTE ON NAMING: leaseDocumentUrl stores a Supabase Storage *path*
 * (e.g. "abc123.pdf"), not a fetchable URL — the bucket is private, so
 * callers must go through getLeaseDocument/createSignedDownloadUrl to get
 * something downloadable. Kept the existing schema field name rather than
 * renaming it, but flagging the name/contents mismatch as a minor gap
 * (Known Issues), not silently glossed over.
 *
 * Wrapped in try/catch so a PDF-generation/storage failure never blocks
 * the lease action itself (creation, renewal, term update) from
 * succeeding — same fire-and-forget-but-logged pattern as
 * createNotification.
 */
async function generateAndStoreLeaseDocument(leaseId) {
    try {
        const lease = await prisma_1.prisma.lease.findUnique({
            where: { id: leaseId },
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
        if (!lease)
            return null;
        const pdfBytes = await (0, pdfService_1.generateLeasePdf)({
            leaseId: lease.id,
            tenantName: lease.tenant.fullName,
            propertyName: lease.unit.property.name,
            propertyAddress: `${lease.unit.property.addressLine1}, ${lease.unit.property.city}, ${lease.unit.property.state}`,
            unitNumber: lease.unit.unitNumber,
            startDate: lease.startDate,
            endDate: lease.endDate,
            rentAmount: Number(lease.rentAmount),
            depositAmount: lease.depositAmount ? Number(lease.depositAmount) : null,
            rentDueDay: lease.rentDueDay,
            lateFeeType: lease.lateFeeType,
            lateFeeAmount: lease.lateFeeAmount ? Number(lease.lateFeeAmount) : null,
            gracePeriodDays: lease.gracePeriodDays,
        });
        const path = `${lease.id}.pdf`;
        await (0, storageService_1.uploadBuffer)(LEASE_DOCUMENTS_BUCKET, path, pdfBytes, "application/pdf");
        await prisma_1.prisma.lease.update({
            where: { id: leaseId },
            data: { leaseDocumentUrl: path },
        });
        return path;
    }
    catch (err) {
        console.error(`[generateAndStoreLeaseDocument] Failed for lease ${leaseId}:`, err);
        return null;
    }
}
exports.createLeaseSchema = zod_1.z.object({
    unitId: zod_1.z.string().min(1),
    tenantEmail: zod_1.z.string().email(),
    tenantFullName: zod_1.z.string().min(1),
    startDate: zod_1.z.coerce.date(),
    endDate: zod_1.z.coerce.date(),
    rentAmount: zod_1.z.number().positive(),
    depositAmount: zod_1.z.number().min(0).optional(),
    rentDueDay: zod_1.z.number().int().min(1).max(31),
    lateFeeType: zod_1.z.enum(["NONE", "FLAT", "PERCENT"]).default("NONE"),
    lateFeeAmount: zod_1.z.number().min(0).optional(),
    gracePeriodDays: zod_1.z.number().int().min(0).default(0),
});
async function createLease(req, res) {
    const user = req.user;
    const data = req.body;
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id: data.unitId } });
    if (!unit) {
        return res.status(404).json({ error: "Unit not found" });
    }
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this property" });
    }
    const existingActiveLease = await prisma_1.prisma.lease.findFirst({
        where: { unitId: data.unitId, status: "ACTIVE" },
    });
    if (existingActiveLease) {
        return res.status(409).json({ error: "This unit already has an active lease" });
    }
    if (data.endDate <= data.startDate) {
        return res.status(400).json({ error: "endDate must be after startDate" });
    }
    const tenant = await generateTenantInvite(data.tenantEmail, data.tenantFullName);
    const lease = await prisma_1.prisma.lease.create({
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
    await prisma_1.prisma.unit.update({
        where: { id: data.unitId },
        data: { status: "OCCUPIED" },
    });
    // 4.17.2: generate the lease PDF and store it. Awaited (not
    // fire-and-forget) so the response's `lease` reflects leaseDocumentUrl
    // when generation succeeds — but failure is caught internally and never
    // throws, so a PDF/storage problem never blocks lease creation.
    const documentPath = await generateAndStoreLeaseDocument(lease.id);
    return res.status(201).json({
        lease: documentPath ? { ...lease, leaseDocumentUrl: documentPath } : lease,
    });
}
// ── Access helper shared by list/detail/update/terminate ────
// A user may act on a lease if they have property access to the lease's
// unit's property, OR if they are the tenant on the lease itself.
async function userHasLeaseAccess(user, leaseUnitId, leaseTenantId) {
    if (user.role === "TENANT") {
        return user.id === leaseTenantId;
    }
    const unit = await prisma_1.prisma.unit.findUnique({
        where: { id: leaseUnitId },
        select: { propertyId: true },
    });
    if (!unit)
        return false;
    return (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
}
// ── List (4.3.2) — GET /leases?propertyId=&unitId=&status= ──
exports.listLeasesQuerySchema = zod_1.z.object({
    propertyId: zod_1.z.string().optional(),
    unitId: zod_1.z.string().optional(),
    status: zod_1.z.enum(["ACTIVE", "EXPIRED", "TERMINATED"]).optional(),
});
async function listLeases(req, res) {
    const user = req.user;
    const query = exports.listLeasesQuerySchema.parse(req.query);
    if (user.role === "TENANT") {
        const leases = await prisma_1.prisma.lease.findMany({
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
    const units = await prisma_1.prisma.unit.findMany({
        where: accessibleUnitWhere,
        select: { id: true, propertyId: true },
    });
    const allowedUnitIds = [];
    for (const unit of units) {
        if (await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId)) {
            allowedUnitIds.push(unit.id);
        }
    }
    const leases = await prisma_1.prisma.lease.findMany({
        where: {
            unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
            ...(query.status && { status: query.status }),
        },
        orderBy: { createdAt: "desc" },
    });
    // If a specific unitId was requested, still enforce access on that unit.
    if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
        const unit = await prisma_1.prisma.unit.findUnique({ where: { id: query.unitId } });
        const hasAccess = unit ? await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId) : false;
        if (!hasAccess) {
            return res.status(403).json({ error: "You do not have access to this unit" });
        }
    }
    return res.json({ leases });
}
// ── Detail (4.3.2) — GET /leases/:id ─────────────────────────
async function getLease(req, res) {
    const user = req.user;
    const { id } = req.params;
    const lease = await prisma_1.prisma.lease.findUnique({ where: { id } });
    if (!lease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    return res.json({ lease });
}
// ── Document (4.17.2) — GET /leases/:id/document ─────────────
// Returns a time-limited signed download URL for the lease's generated
// PDF. If leaseDocumentUrl is missing (e.g. this lease predates 4.17.2, or
// the original generation attempt failed and was swallowed by
// generateAndStoreLeaseDocument's try/catch), regenerates it on demand
// rather than 404ing — a lease should always be able to produce its
// document, even if the original auto-generation at creation time failed.
async function getLeaseDocument(req, res) {
    const user = req.user;
    const { id } = req.params;
    const lease = await prisma_1.prisma.lease.findUnique({ where: { id } });
    if (!lease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    let path = lease.leaseDocumentUrl;
    if (!path) {
        path = await generateAndStoreLeaseDocument(lease.id);
        if (!path) {
            return res.status(500).json({ error: "Failed to generate lease document" });
        }
    }
    try {
        const signedUrl = await (0, storageService_1.createSignedDownloadUrl)(LEASE_DOCUMENTS_BUCKET, path);
        return res.json({ url: signedUrl });
    }
    catch (err) {
        console.error(`[getLeaseDocument] Failed to sign URL for lease ${id}:`, err);
        return res.status(500).json({ error: "Failed to generate document download link" });
    }
}
// ── Update (4.3.3) — PATCH /leases/:id ───────────────────────
// Tenants may not update lease terms; only landlord/PM with property access.
exports.updateLeaseSchema = zod_1.z.object({
    rentAmount: zod_1.z.number().positive().optional(),
    depositAmount: zod_1.z.number().min(0).optional(),
    rentDueDay: zod_1.z.number().int().min(1).max(31).optional(),
    lateFeeType: zod_1.z.enum(["NONE", "FLAT", "PERCENT"]).optional(),
    lateFeeAmount: zod_1.z.number().min(0).optional(),
    gracePeriodDays: zod_1.z.number().int().min(0).optional(),
    endDate: zod_1.z.coerce.date().optional(),
    auditNote: zod_1.z.string().min(1),
});
async function updateLease(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { auditNote, ...data } = req.body;
    const lease = await prisma_1.prisma.lease.findUnique({ where: { id } });
    if (!lease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Tenants cannot update lease terms" });
    }
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id: lease.unitId } });
    const hasAccess = unit ? await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId) : false;
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    const updated = await prisma_1.prisma.lease.update({ where: { id }, data });
    // Audit note is logged for now; Section 16 already flags there's no
    // dedicated audit_log table yet in the schema — this stores it in
    // server logs rather than losing it silently. Flagging as a known gap.
    console.log(`[AUDIT] Lease ${id} updated by ${user.id} (${user.role}): ${auditNote}`);
    // Terms that appear on the printed lease document changed — regenerate
    // the PDF so leaseDocumentUrl doesn't go stale relative to the DB record.
    // Fire-and-forget-but-logged (same pattern as creation) so a
    // regeneration failure never blocks the term update itself.
    const termsFieldsChanged = Object.keys(data).length > 0;
    if (termsFieldsChanged) {
        void generateAndStoreLeaseDocument(id);
    }
    return res.json({ lease: updated });
}
// ── Terminate (4.3.4) — POST /leases/:id/terminate ───────────
async function terminateLease(req, res) {
    const user = req.user;
    const { id } = req.params;
    const lease = await prisma_1.prisma.lease.findUnique({ where: { id } });
    if (!lease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Tenants cannot terminate leases" });
    }
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id: lease.unitId } });
    const hasAccess = unit ? await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId) : false;
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    if (lease.status !== "ACTIVE") {
        return res.status(400).json({ error: "Only an active lease can be terminated" });
    }
    const updated = await prisma_1.prisma.lease.update({
        where: { id },
        data: { status: "TERMINATED" },
    });
    await prisma_1.prisma.unit.update({
        where: { id: lease.unitId },
        data: { status: "VACANT" },
    });
    return res.json({ lease: updated });
}
// ── Renew (4.3.5) — POST /leases/:id/renew ───────────────────
exports.renewLeaseSchema = zod_1.z.object({
    startDate: zod_1.z.coerce.date(),
    endDate: zod_1.z.coerce.date(),
    rentAmount: zod_1.z.number().positive().optional(),
    depositAmount: zod_1.z.number().min(0).optional(),
    rentDueDay: zod_1.z.number().int().min(1).max(31).optional(),
    lateFeeType: zod_1.z.enum(["NONE", "FLAT", "PERCENT"]).optional(),
    lateFeeAmount: zod_1.z.number().min(0).optional(),
    gracePeriodDays: zod_1.z.number().int().min(0).optional(),
});
async function renewLease(req, res) {
    const user = req.user;
    const { id } = req.params;
    const data = req.body;
    const oldLease = await prisma_1.prisma.lease.findUnique({ where: { id } });
    if (!oldLease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Tenants cannot renew leases" });
    }
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id: oldLease.unitId } });
    const hasAccess = unit ? await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId) : false;
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    if (oldLease.status !== "ACTIVE") {
        return res.status(400).json({ error: "Only an active lease can be renewed" });
    }
    if (data.endDate <= data.startDate) {
        return res.status(400).json({ error: "endDate must be after startDate" });
    }
    const [, newLease] = await prisma_1.prisma.$transaction([
        prisma_1.prisma.lease.update({ where: { id: oldLease.id }, data: { status: "EXPIRED" } }),
        prisma_1.prisma.lease.create({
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
    // 4.17.2: the new lease gets its own PDF (different id, path, and
    // possibly different terms) — awaited so the response reflects it, same
    // failure-tolerant pattern as createLease.
    const documentPath = await generateAndStoreLeaseDocument(newLease.id);
    return res.status(201).json({
        lease: documentPath ? { ...newLease, leaseDocumentUrl: documentPath } : newLease,
        previousLeaseId: oldLease.id,
    });
}
