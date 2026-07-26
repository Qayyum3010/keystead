"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLandlordDashboard = getLandlordDashboard;
exports.getTenantDashboard = getTenantDashboard;
const prisma_1 = require("../lib/prisma");
async function getAccessiblePropertyIds(userId, role) {
    if (role === "LANDLORD") {
        const properties = await prisma_1.prisma.property.findMany({
            where: { landlordId: userId, isArchived: false },
            select: { id: true },
        });
        return properties.map((p) => p.id);
    }
    if (role === "PROPERTY_MANAGER") {
        const assignments = await prisma_1.prisma.propertyManager.findMany({
            where: { userId, status: "ACTIVE" },
            select: { propertyId: true },
        });
        return assignments.map((a) => a.propertyId);
    }
    return [];
}
async function getLandlordDashboard(req, res) {
    const user = req.user;
    const propertyIds = await getAccessiblePropertyIds(user.id, user.role);
    if (propertyIds.length === 0) {
        return res.json({
            occupancyRate: 0,
            totalUnits: 0,
            occupiedUnits: 0,
            incomeCollected: 0,
            incomeExpected: 0,
            openTickets: 0,
            expiringLeases: [],
        });
    }
    const units = await prisma_1.prisma.unit.findMany({
        where: { propertyId: { in: propertyIds } },
        select: { status: true },
    });
    const totalUnits = units.length;
    const occupiedUnits = units.filter((u) => u.status === "OCCUPIED").length;
    const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 1000) / 10 : 0;
    // "Income vs expected" is scoped to payments due in the current calendar
    // month — matches the rent-charge job's monthly cadence. Assumption, not
    // explicitly specified in the checklist; flagged in Known Issues.
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const monthPayments = await prisma_1.prisma.payment.findMany({
        where: {
            dueDate: { gte: monthStart, lt: monthEnd },
            lease: { unit: { propertyId: { in: propertyIds } } },
        },
        select: { amount: true, status: true },
    });
    const incomeExpected = monthPayments.reduce((sum, p) => sum + Number(p.amount), 0);
    const incomeCollected = monthPayments
        .filter((p) => p.status === "COMPLETED")
        .reduce((sum, p) => sum + Number(p.amount), 0);
    const openTickets = await prisma_1.prisma.maintenanceRequest.count({
        where: {
            status: { in: ["OPEN", "IN_PROGRESS"] },
            unit: { propertyId: { in: propertyIds } },
        },
    });
    const thirtyDaysOut = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    const expiringLeases = await prisma_1.prisma.lease.findMany({
        where: {
            status: "ACTIVE",
            endDate: { gte: now, lte: thirtyDaysOut },
            unit: { propertyId: { in: propertyIds } },
        },
        select: {
            id: true,
            endDate: true,
            rentAmount: true,
            unit: {
                select: {
                    id: true,
                    unitNumber: true,
                    property: { select: { id: true, name: true } },
                },
            },
            tenant: { select: { id: true, fullName: true } },
        },
        orderBy: { endDate: "asc" },
    });
    res.json({
        occupancyRate,
        totalUnits,
        occupiedUnits,
        incomeCollected,
        incomeExpected,
        openTickets,
        expiringLeases,
    });
}
async function getTenantDashboard(req, res) {
    const user = req.user;
    const lease = await prisma_1.prisma.lease.findFirst({
        where: { tenantId: user.id, status: "ACTIVE" },
        include: {
            unit: {
                include: {
                    property: {
                        select: { id: true, name: true, addressLine1: true, city: true, state: true },
                    },
                },
            },
        },
        orderBy: { startDate: "desc" },
    });
    let balance = 0;
    if (lease) {
        const outstanding = await prisma_1.prisma.payment.findMany({
            where: { leaseId: lease.id, status: { in: ["PENDING", "FAILED"] } },
            select: { amount: true },
        });
        balance = outstanding.reduce((sum, p) => sum + Number(p.amount), 0);
    }
    const openTickets = await prisma_1.prisma.maintenanceRequest.count({
        where: { tenantId: user.id, status: { in: ["OPEN", "IN_PROGRESS"] } },
    });
    res.json({
        balance,
        lease: lease
            ? {
                id: lease.id,
                startDate: lease.startDate,
                endDate: lease.endDate,
                rentAmount: lease.rentAmount,
                status: lease.status,
                unit: {
                    id: lease.unit.id,
                    unitNumber: lease.unit.unitNumber,
                    property: lease.unit.property,
                },
            }
            : null,
        openTickets,
    });
}
