"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMessageSchema = void 0;
exports.listMessages = listMessages;
exports.createMessage = createMessage;
exports.markMessageRead = markMessageRead;
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const propertyAccessService_1 = require("../services/propertyAccessService");
// Same access shape used throughout the app: tenant on their own lease,
// or landlord/PM with property access via the lease's unit.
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
// ── List messages — GET /leases/:leaseId/messages ────────────────────────
async function listMessages(req, res) {
    const user = req.user;
    const { leaseId } = req.params;
    const lease = await prisma_1.prisma.lease.findUnique({ where: { id: leaseId } });
    if (!lease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    const messages = await prisma_1.prisma.message.findMany({
        where: { leaseId },
        orderBy: { createdAt: "asc" },
        include: { sender: { select: { id: true, fullName: true, role: true } } },
    });
    res.json({ messages });
}
// ── Send message — POST /leases/:leaseId/messages ────────────────────────
exports.createMessageSchema = zod_1.z.object({
    body: zod_1.z.string().min(1),
});
async function createMessage(req, res) {
    const user = req.user;
    const { leaseId } = req.params;
    const { body } = req.body;
    const lease = await prisma_1.prisma.lease.findUnique({ where: { id: leaseId } });
    if (!lease) {
        return res.status(404).json({ error: "Lease not found" });
    }
    const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this lease" });
    }
    const message = await prisma_1.prisma.message.create({
        data: { leaseId, senderId: user.id, body },
    });
    res.status(201).json({ message });
}
// ── Mark read — PATCH /messages/:id/read ─────────────────────────────────
// Idempotent — re-marking an already-read message doesn't overwrite readAt,
// same pattern as markNotificationRead. A user marks a message read that
// they have lease access to (not restricted to "the other party" — either
// side can clear their own unread badge this way).
async function markMessageRead(req, res) {
    const user = req.user;
    const { id } = req.params;
    const message = await prisma_1.prisma.message.findUnique({
        where: { id },
        include: { lease: { select: { unitId: true, tenantId: true } } },
    });
    if (!message) {
        return res.status(404).json({ error: "Message not found" });
    }
    const hasAccess = await userHasLeaseAccess(user, message.lease.unitId, message.lease.tenantId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this message" });
    }
    const updated = await prisma_1.prisma.message.update({
        where: { id },
        data: { readAt: message.readAt ?? new Date() },
    });
    res.json({ message: updated });
}
