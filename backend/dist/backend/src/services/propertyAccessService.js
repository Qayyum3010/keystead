"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userHasPropertyAccess = userHasPropertyAccess;
const prisma_1 = require("../lib/prisma");
/**
 * Shared access check: true if the given user (landlord owner or active PM)
 * has access to the given property. Mirrors requirePropertyAccess (3.10.3)
 * logic so it can be reused for non-:propertyId-shaped routes like /units.
 */
async function userHasPropertyAccess(user, propertyId) {
    const property = await prisma_1.prisma.property.findUnique({
        where: { id: propertyId },
        select: { landlordId: true },
    });
    if (!property)
        return false;
    if (user.role === "LANDLORD") {
        return property.landlordId === user.id;
    }
    if (user.role === "PROPERTY_MANAGER") {
        const assignment = await prisma_1.prisma.propertyManager.findFirst({
            where: { userId: user.id, propertyId, status: "ACTIVE" },
            select: { id: true },
        });
        return !!assignment;
    }
    return false;
}
