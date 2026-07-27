import { apiClient } from "@/lib/apiClient";

export interface NotificationPreferences {
  masterEmail: boolean;
  rentReminders: boolean;
  paymentReceipts: boolean;
  maintenanceUpdates: boolean;
  leaseExpiry: boolean;
  teamInvites: boolean;
}

export function getNotificationPreferences() {
  return apiClient.get<{ preferences: NotificationPreferences }>(
    "/notifications/preferences",
  );
}

export function updateNotificationPreferences(patch: Partial<NotificationPreferences>) {
  return apiClient.patch<{ preferences: NotificationPreferences }>(
    "/notifications/preferences",
    patch,
  );
}

// ── Notification list (7.28.2) ───────────────────────────────────────
// payload is a free-form JSON blob set per event type in notificationService
// on the backend (no fixed shape) — we defensively read `message`/`link`
// off it and fall back to a humanized version of `type` if absent.

export interface AppNotification {
  id: string;
  type: string;
  payload: { message?: string; link?: string } & Record<string, unknown>;
  readAt: string | null;
  createdAt: string;
}

export function listNotifications(unreadOnly = false) {
  const qs = unreadOnly ? "?unreadOnly=true" : "";
  return apiClient.get<{ notifications: AppNotification[] }>(`/notifications${qs}`);
}

export function markNotificationRead(id: string) {
  return apiClient.patch<{ notification: AppNotification }>(`/notifications/${id}/read`);
}

export function markAllNotificationsRead() {
  return apiClient.patch<{ updatedCount: number }>("/notifications/read-all");
}
