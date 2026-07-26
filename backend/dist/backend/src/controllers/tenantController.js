"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTenants = listTenants;
const prisma_1 = require("../lib/prisma");
async function listTenants(req, res) {
    const user = req.user;
    const { search, propertyId } = req.query;
    let propertyIds;
    if (user.role === "LANDLORD") {
        const properties = await prisma_1.prisma.property.findMany({
            where: { landlordId: user.id, ...(propertyId ? { id: propertyId } : {}) },
            select: { id: true },
        });
        propertyIds = properties.map((p) => p.id);
    }
    else if (user.role === "PROPERTY_MANAGER") {
        const assignments = await prisma_1.prisma.propertyManager.findMany({
            where: { userId: user.id, status: "ACTIVE", ...(propertyId ? { propertyId } : {}) },
            select: { propertyId: true },
        });
        propertyIds = assignments.map((a) => a.propertyId);
    }
    else {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    if (propertyIds.length === 0) {
        return res.json({ tenants: [] });
    }
    const leases = await prisma_1.prisma.lease.findMany({
        where: {
            unit: { propertyId: { in: propertyIds } },
            status: "ACTIVE",
            ...(search
                ? { tenant: { fullName: { contains: search, mode: "insensitive" } } }
                : {}),
        },
        select: {
            id: true,
            rentAmount: true,
            endDate: true,
            tenant: { select: { id: true, fullName: true, email: true, phone: true } },
            unit: {
                select: {
                    id: true,
                    unitNumber: true,
                    property: { select: { id: true, name: true } },
                },
            },
        },
        orderBy: { tenant: { fullName: "asc" } },
    });
    const tenants = leases.map((l) => ({
        tenantId: l.tenant.id,
        fullName: l.tenant.fullName,
        email: l.tenant.email,
        phone: l.tenant.phone,
        leaseId: l.id,
        rentAmount: l.rentAmount,
        leaseEndDate: l.endDate,
        unit: l.unit,
    }));
    res.json({ tenants });
}
