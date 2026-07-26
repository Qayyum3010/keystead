import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export async function listNotifications(req: Request, res: Response) {
  const userId = req.user!.id;
  const unreadOnly = req.query.unreadOnly === "true";

  const notifications = await prisma.notification.findMany({
    where: {
      userId,
      ...(unreadOnly ? { readAt: null } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  res.json({ notifications });
}

export async function markNotificationRead(req: Request, res: Response) {
  const userId = req.user!.id;
  const { id } = req.params;

  const notification = await prisma.notification.findUnique({ where: { id } });

  if (!notification || notification.userId !== userId) {
    return res.status(404).json({ error: "Notification not found" });
  }

  const updated = await prisma.notification.update({
    where: { id },
    data: { readAt: notification.readAt ?? new Date() },
  });

  res.json({ notification: updated });
}

export async function markAllNotificationsRead(req: Request, res: Response) {
  const userId = req.user!.id;

  const result = await prisma.notification.updateMany({
    where: { userId, readAt: null },
    data: { readAt: new Date() },
  });

  res.json({ updatedCount: result.count });
}
