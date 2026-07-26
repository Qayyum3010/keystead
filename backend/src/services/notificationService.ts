import { prisma } from "../lib/prisma";
import type { Prisma } from "../generated/prisma";

// Not a DB enum (notifications.type is a plain string column) — kept as a
// union here purely for compile-time safety at call sites. Extend as new
// event types are wired in (payments, maintenance, leases, PM invites).
export type NotificationType =
  | "PAYMENT_RECEIVED"
  | "PAYMENT_FAILED"
  | "PAYMENT_OVERDUE"
  | "LATE_FEE_APPLIED"
  | "MAINTENANCE_CREATED"
  | "MAINTENANCE_STATUS_CHANGED"
  | "MAINTENANCE_ASSIGNED"
  | "MAINTENANCE_COMMENT"
  | "LEASE_CREATED"
  | "LEASE_TERMINATED"
  | "LEASE_RENEWED"
  | "LEASE_EXPIRING"
  | "PM_INVITED"
  | "PM_ACCEPTED";

/**
 * Creates a Notification row for a user. Deliberately fire-and-forget from
 * the caller's perspective — callers should wrap this in try/catch so a
 * notification failure never blocks the primary action (payment recorded,
 * lease created, etc.). Not wired into any controller yet; that's follow-up
 * work for whichever subtask touches each event site.
 */
export async function createNotification(
  userId: string,
  type: NotificationType | string,
  payload: Prisma.InputJsonValue,
) {
  return prisma.notification.create({
    data: {
      userId,
      type,
      payload,
    },
  });
}
