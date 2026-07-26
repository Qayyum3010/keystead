"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listNotifications = listNotifications;
exports.markNotificationRead = markNotificationRead;
exports.markAllNotificationsRead = markAllNotificationsRead;
const prisma_1 = require("../lib/prisma");
async function listNotifications(req, res) {
    const userId = req.user.id;
    const unreadOnly = req.query.unreadOnly === "true";
    const notifications = await prisma_1.prisma.notification.findMany({
        where: {
            userId,
            ...(unreadOnly ? { readAt: null } : {}),
        },
        orderBy: { createdAt: "desc" },
        take: 100,
    });
    res.json({ notifications });
}
async function markNotificationRead(req, res) {
    const userId = req.user.id;
    const { id } = req.params;
    const notification = await prisma_1.prisma.notification.findUnique({ where: { id } });
    if (!notification || notification.userId !== userId) {
        return res.status(404).json({ error: "Notification not found" });
    }
    const updated = await prisma_1.prisma.notification.update({
        where: { id },
        data: { readAt: notification.readAt ?? new Date() },
    });
    res.json({ notification: updated });
}
async function markAllNotificationsRead(req, res) {
    const userId = req.user.id;
    const result = await prisma_1.prisma.notification.updateMany({
        where: { userId, readAt: null },
        data: { readAt: new Date() },
    });
    res.json({ updatedCount: result.count });
}
