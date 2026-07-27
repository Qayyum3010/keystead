import type { Request, Response } from "express";
import { z } from "zod";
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

// ── Notification preferences (7.27.2) ────────────────────────────────
// Stored as a JSON blob on the user row rather than a separate table —
// it's a small fixed set of booleans read/written as a whole, so a
// dedicated table would be unnecessary overhead.

export const NOTIFICATION_PREFERENCE_KEYS = [
  "masterEmail",
  "rentReminders",
  "paymentReceipts",
  "maintenanceUpdates",
  "leaseExpiry",
  "teamInvites",
] as const;

export const updateNotificationPreferencesSchema = z.object({
  masterEmail: z.boolean().optional(),
  rentReminders: z.boolean().optional(),
  paymentReceipts: z.boolean().optional(),
  maintenanceUpdates: z.boolean().optional(),
  leaseExpiry: z.boolean().optional(),
  teamInvites: z.boolean().optional(),
});

export async function getNotificationPreferences(req: Request, res: Response) {
  const userId = req.user!.id;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { notificationPreferences: true },
  });
  res.json({ preferences: user?.notificationPreferences ?? {} });
}

export async function updateNotificationPreferences(req: Request, res: Response) {
  const userId = req.user!.id;
  const patch = req.body as z.infer<typeof updateNotificationPreferencesSchema>;

  const existing = await prisma.user.findUnique({
    where: { id: userId },
    select: { notificationPreferences: true },
  });

  const current = (existing?.notificationPreferences as Record<string, boolean>) ?? {};
  const merged = { ...current, ...patch };

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { notificationPreferences: merged },
    select: { notificationPreferences: true },
  });

  res.json({ preferences: updated.notificationPreferences });
}
