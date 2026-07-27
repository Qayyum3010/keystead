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
//
// NOTE: if you're seeing "notificationPreferences does not exist on type
// UserSelect" here, it means `npx prisma generate` hasn't been re-run
// since the `notificationPreferences` field was added to schema.prisma —
// run that first. This file's code is correct against the schema as
// written; the error is a stale generated-client issue, not a bug here.

const DEFAULT_NOTIFICATION_PREFERENCES = {
  masterEmail: true,
  rentReminders: true,
  paymentReceipts: true,
  maintenanceUpdates: true,
  leaseExpiry: true,
  teamInvites: true,
};

export type NotificationPreferences = typeof DEFAULT_NOTIFICATION_PREFERENCES;

export const NOTIFICATION_PREFERENCE_KEYS = Object.keys(
  DEFAULT_NOTIFICATION_PREFERENCES,
) as (keyof NotificationPreferences)[];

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

  const stored =
    (user?.notificationPreferences as Partial<NotificationPreferences>) ?? {};

  res.json({
    preferences: { ...DEFAULT_NOTIFICATION_PREFERENCES, ...stored },
  });
}

export async function updateNotificationPreferences(req: Request, res: Response) {
  const userId = req.user!.id;
  const patch = req.body as z.infer<typeof updateNotificationPreferencesSchema>;

  const existing = await prisma.user.findUnique({
    where: { id: userId },
    select: { notificationPreferences: true },
  });

  const current =
    (existing?.notificationPreferences as Partial<NotificationPreferences>) ?? {};
  const merged: NotificationPreferences = {
    ...DEFAULT_NOTIFICATION_PREFERENCES,
    ...current,
    ...patch,
  };

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { notificationPreferences: merged },
    select: { notificationPreferences: true },
  });

  res.json({ preferences: updated.notificationPreferences });
}
