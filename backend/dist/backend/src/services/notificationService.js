"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNotification = createNotification;
const prisma_1 = require("../lib/prisma");
/**
 * Creates a Notification row for a user. Deliberately fire-and-forget from
 * the caller's perspective — callers should wrap this in try/catch so a
 * notification failure never blocks the primary action (payment recorded,
 * lease created, etc.). Not wired into any controller yet; that's follow-up
 * work for whichever subtask touches each event site.
 */
async function createNotification(userId, type, payload) {
    return prisma_1.prisma.notification.create({
        data: {
            userId,
            type,
            payload,
        },
    });
}
