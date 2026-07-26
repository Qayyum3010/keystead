"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addMaintenanceCommentSchema = exports.addMaintenancePhotoSchema = exports.assignMaintenanceRequestSchema = exports.updateMaintenanceStatusSchema = exports.listMaintenanceRequestsQuerySchema = exports.createMaintenanceRequestSchema = void 0;
exports.createMaintenanceRequest = createMaintenanceRequest;
exports.listMaintenanceRequests = listMaintenanceRequests;
exports.updateMaintenanceStatus = updateMaintenanceStatus;
exports.assignMaintenanceRequest = assignMaintenanceRequest;
exports.addMaintenancePhoto = addMaintenancePhoto;
exports.addMaintenanceComment = addMaintenanceComment;
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const propertyAccessService_1 = require("../services/propertyAccessService");
// ── Shared access helper ──────────────────────────────────────────────
// Tenant may act on their own ticket; landlord/PM may act if they have
// property access to the ticket's unit.
async function userHasMaintenanceAccess(user, request) {
    if (user.role === "TENANT") {
        return user.id === request.tenantId;
    }
    const unit = await prisma_1.prisma.unit.findUnique({
        where: { id: request.unitId },
        select: { propertyId: true },
    });
    if (!unit)
        return false;
    return (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
}
// ── Create (4.9.1) — POST /maintenance-requests ──────────────────────
// Tenants submit for their own active lease's unit. Landlord/PM may submit
// on a tenant's behalf (e.g. reported by phone) by supplying tenantId, but
// must have property access to the unit.
exports.createMaintenanceRequestSchema = zod_1.z.object({
    unitId: zod_1.z.string().min(1),
    title: zod_1.z.string().min(1),
    description: zod_1.z.string().min(1),
    priority: zod_1.z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
    tenantId: zod_1.z.string().optional(),
});
async function createMaintenanceRequest(req, res) {
    const user = req.user;
    const data = req.body;
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id: data.unitId } });
    if (!unit) {
        return res.status(404).json({ error: "Unit not found" });
    }
    let tenantId;
    if (user.role === "TENANT") {
        const activeLease = await prisma_1.prisma.lease.findFirst({
            where: { unitId: data.unitId, tenantId: user.id, status: "ACTIVE" },
            select: { id: true },
        });
        if (!activeLease) {
            return res
                .status(403)
                .json({ error: "You do not have an active lease on this unit" });
        }
        tenantId = user.id;
    }
    else {
        const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
        if (!hasAccess) {
            return res.status(403).json({ error: "You do not have access to this unit" });
        }
        if (!data.tenantId) {
            return res
                .status(400)
                .json({ error: "tenantId is required when submitted by landlord/PM" });
        }
        tenantId = data.tenantId;
    }
    const maintenanceRequest = await prisma_1.prisma.maintenanceRequest.create({
        data: {
            unitId: data.unitId,
            tenantId,
            title: data.title,
            description: data.description,
            priority: data.priority,
            status: "OPEN",
        },
    });
    return res.status(201).json({ maintenanceRequest });
}
// ── List (4.9.1) — GET /maintenance-requests?propertyId=&unitId=&status= ──
exports.listMaintenanceRequestsQuerySchema = zod_1.z.object({
    propertyId: zod_1.z.string().optional(),
    unitId: zod_1.z.string().optional(),
    status: zod_1.z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).optional(),
});
async function listMaintenanceRequests(req, res) {
    const user = req.user;
    const query = exports.listMaintenanceRequestsQuerySchema.parse(req.query);
    if (user.role === "TENANT") {
        const requests = await prisma_1.prisma.maintenanceRequest.findMany({
            where: {
                tenantId: user.id,
                ...(query.status && { status: query.status }),
            },
            orderBy: { createdAt: "desc" },
        });
        return res.json({ maintenanceRequests: requests });
    }
    const units = await prisma_1.prisma.unit.findMany({
        where: query.propertyId ? { propertyId: query.propertyId } : {},
        select: { id: true, propertyId: true },
    });
    const allowedUnitIds = [];
    for (const unit of units) {
        if (await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId)) {
            allowedUnitIds.push(unit.id);
        }
    }
    if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
        const unit = await prisma_1.prisma.unit.findUnique({ where: { id: query.unitId } });
        const hasAccess = unit ? await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId) : false;
        if (!hasAccess) {
            return res.status(403).json({ error: "You do not have access to this unit" });
        }
    }
    const requests = await prisma_1.prisma.maintenanceRequest.findMany({
        where: {
            unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
            ...(query.status && { status: query.status }),
        },
        orderBy: { createdAt: "desc" },
    });
    return res.json({ maintenanceRequests: requests });
}
// ── Update status (4.9.2) — PATCH /maintenance-requests/:id/status ──────
// Landlord/PM only. Sets resolvedAt automatically when moving into
// RESOLVED or CLOSED; clears it if reopened back to OPEN/IN_PROGRESS.
exports.updateMaintenanceStatusSchema = zod_1.z.object({
    status: zod_1.z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
});
async function updateMaintenanceStatus(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { status } = req.body;
    const request = await prisma_1.prisma.maintenanceRequest.findUnique({ where: { id } });
    if (!request) {
        return res.status(404).json({ error: "Maintenance request not found" });
    }
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Tenants cannot update ticket status" });
    }
    const hasAccess = await userHasMaintenanceAccess(user, request);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this ticket" });
    }
    const isResolving = status === "RESOLVED" || status === "CLOSED";
    const updated = await prisma_1.prisma.maintenanceRequest.update({
        where: { id },
        data: {
            status,
            resolvedAt: isResolving ? (request.resolvedAt ?? new Date()) : null,
        },
    });
    return res.json({ maintenanceRequest: updated });
}
// ── Assign (4.9.2) — POST /maintenance-requests/:id/assign ──────────────
// Landlord/PM only. assignedTo must be an existing user (typically a PM);
// the schema's FK constraint (onDelete: Restrict) will reject a bad id.
exports.assignMaintenanceRequestSchema = zod_1.z.object({
    assignedTo: zod_1.z.string().min(1),
});
async function assignMaintenanceRequest(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { assignedTo } = req.body;
    const request = await prisma_1.prisma.maintenanceRequest.findUnique({ where: { id } });
    if (!request) {
        return res.status(404).json({ error: "Maintenance request not found" });
    }
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Tenants cannot assign tickets" });
    }
    const hasAccess = await userHasMaintenanceAccess(user, request);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this ticket" });
    }
    const assignee = await prisma_1.prisma.user.findUnique({ where: { id: assignedTo } });
    if (!assignee) {
        return res.status(404).json({ error: "Assignee user not found" });
    }
    const updated = await prisma_1.prisma.maintenanceRequest.update({
        where: { id },
        data: {
            assignedTo,
            status: request.status === "OPEN" ? "IN_PROGRESS" : request.status,
        },
    });
    return res.json({ maintenanceRequest: updated });
}
// ── Add photo (4.9.3) — POST /maintenance-requests/:id/photos ──────────
// Tenant (own ticket) or landlord/PM (with access). photoUrl is expected to
// already be an uploaded file's URL — actual file upload/storage is a
// separate concern (Phase 10 third-party integrations), not built here.
exports.addMaintenancePhotoSchema = zod_1.z.object({
    photoUrl: zod_1.z.string().url(),
});
async function addMaintenancePhoto(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { photoUrl } = req.body;
    const request = await prisma_1.prisma.maintenanceRequest.findUnique({ where: { id } });
    if (!request) {
        return res.status(404).json({ error: "Maintenance request not found" });
    }
    const hasAccess = await userHasMaintenanceAccess(user, request);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this ticket" });
    }
    const photo = await prisma_1.prisma.maintenancePhoto.create({
        data: {
            maintenanceRequestId: id,
            photoUrl,
        },
    });
    return res.status(201).json({ photo });
}
// ── Add comment (4.9.3) — POST /maintenance-requests/:id/comments ───────
// Tenant (own ticket) or landlord/PM (with access).
exports.addMaintenanceCommentSchema = zod_1.z.object({
    comment: zod_1.z.string().min(1),
});
async function addMaintenanceComment(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { comment } = req.body;
    const request = await prisma_1.prisma.maintenanceRequest.findUnique({ where: { id } });
    if (!request) {
        return res.status(404).json({ error: "Maintenance request not found" });
    }
    const hasAccess = await userHasMaintenanceAccess(user, request);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this ticket" });
    }
    const created = await prisma_1.prisma.maintenanceComment.create({
        data: {
            maintenanceRequestId: id,
            authorId: user.id,
            comment,
        },
    });
    return res.status(201).json({ comment: created });
}
