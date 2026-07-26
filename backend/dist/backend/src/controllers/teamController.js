"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTeam = listTeam;
exports.revokeTeamMember = revokeTeamMember;
const prisma_1 = require("../lib/prisma");
async function getLandlordPropertyIds(landlordId) {
    const properties = await prisma_1.prisma.property.findMany({
        where: { landlordId },
        select: { id: true },
    });
    return properties.map((p) => p.id);
}
async function listTeam(req, res) {
    const user = req.user;
    if (user.role !== "LANDLORD") {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const propertyIds = await getLandlordPropertyIds(user.id);
    if (propertyIds.length === 0) {
        return res.json({ team: [] });
    }
    const assignments = await prisma_1.prisma.propertyManager.findMany({
        where: { propertyId: { in: propertyIds } },
        select: {
            id: true,
            status: true,
            createdAt: true,
            user: { select: { id: true, fullName: true, email: true, phone: true } },
            property: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: "desc" },
    });
    res.json({ team: assignments });
}
async function revokeTeamMember(req, res) {
    const user = req.user;
    const { id } = req.params;
    if (user.role !== "LANDLORD") {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const assignment = await prisma_1.prisma.propertyManager.findUnique({
        where: { id },
        select: { id: true, status: true, property: { select: { landlordId: true } } },
    });
    if (!assignment || assignment.property.landlordId !== user.id) {
        return res.status(404).json({ error: "Property manager assignment not found" });
    }
    if (assignment.status === "REVOKED") {
        return res.json({ message: "Already revoked", propertyManager: assignment });
    }
    const updated = await prisma_1.prisma.propertyManager.update({
        where: { id },
        data: { status: "REVOKED" },
    });
    res.json({ propertyManager: updated });
}
