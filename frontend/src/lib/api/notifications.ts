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
