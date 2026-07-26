"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUnitSchema = exports.createUnitSchema = void 0;
exports.listUnits = listUnits;
exports.createUnit = createUnit;
exports.updateUnit = updateUnit;
exports.deleteUnit = deleteUnit;
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
const propertyAccessService_1 = require("../services/propertyAccessService");
exports.createUnitSchema = zod_1.z.object({
    propertyId: zod_1.z.string().min(1),
    unitNumber: zod_1.z.string().min(1),
    bedrooms: zod_1.z.number().int().min(0),
    bathrooms: zod_1.z.number().min(0),
    sqft: zod_1.z.number().int().positive().optional(),
    baseRent: zod_1.z.number().positive(),
});
exports.updateUnitSchema = zod_1.z.object({
    unitNumber: zod_1.z.string().min(1).optional(),
    bedrooms: zod_1.z.number().int().min(0).optional(),
    bathrooms: zod_1.z.number().min(0).optional(),
    sqft: zod_1.z.number().int().positive().optional(),
    baseRent: zod_1.z.number().positive().optional(),
    status: zod_1.z.enum(["VACANT", "OCCUPIED", "MAINTENANCE"]).optional(),
});
// GET /units?propertyId=...
async function listUnits(req, res) {
    const user = req.user;
    const propertyId = req.query.propertyId;
    if (!propertyId) {
        return res.status(400).json({ error: "propertyId query param is required" });
    }
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this property" });
    }
    const units = await prisma_1.prisma.unit.findMany({
        where: { propertyId },
        orderBy: { unitNumber: "asc" },
    });
    return res.json({ units });
}
// POST /units
async function createUnit(req, res) {
    const user = req.user;
    const data = req.body;
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, data.propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this property" });
    }
    const existing = await prisma_1.prisma.unit.findUnique({
        where: {
            propertyId_unitNumber: {
                propertyId: data.propertyId,
                unitNumber: data.unitNumber,
            },
        },
    });
    if (existing) {
        return res
            .status(409)
            .json({ error: "A unit with this number already exists on this property" });
    }
    const unit = await prisma_1.prisma.unit.create({
        data: {
            propertyId: data.propertyId,
            unitNumber: data.unitNumber,
            bedrooms: data.bedrooms,
            bathrooms: data.bathrooms,
            sqft: data.sqft,
            baseRent: data.baseRent,
        },
    });
    return res.status(201).json({ unit });
}
// PATCH /units/:id
async function updateUnit(req, res) {
    const user = req.user;
    const { id } = req.params;
    const data = req.body;
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id } });
    if (!unit) {
        return res.status(404).json({ error: "Unit not found" });
    }
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this property" });
    }
    const updated = await prisma_1.prisma.unit.update({ where: { id }, data });
    return res.json({ unit: updated });
}
// DELETE /units/:id — blocked if active lease
async function deleteUnit(req, res) {
    const user = req.user;
    const { id } = req.params;
    const unit = await prisma_1.prisma.unit.findUnique({ where: { id } });
    if (!unit) {
        return res.status(404).json({ error: "Unit not found" });
    }
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, unit.propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "You do not have access to this property" });
    }
    const activeLeaseCount = await prisma_1.prisma.lease.count({
        where: { unitId: id, status: "ACTIVE" },
    });
    if (activeLeaseCount > 0) {
        return res.status(400).json({
            error: "Cannot delete a unit with an active lease. Terminate the lease first.",
        });
    }
    await prisma_1.prisma.unit.delete({ where: { id } });
    return res.status(204).send();
}
