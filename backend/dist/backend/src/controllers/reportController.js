"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getReports = getReports;
const prisma_1 = require("../lib/prisma");
async function getAccessiblePropertyIds(userId, role) {
    if (role === "LANDLORD") {
        const properties = await prisma_1.prisma.property.findMany({
            where: { landlordId: userId },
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
/**
 * GET /reports?months=6 — income by property/month (COMPLETED payments only,
 * grouped by payment.dueDate's month) and an overall delinquency rate
 * (share of past-due RENT payments still PENDING/FAILED) over the window.
 * `months` defaults to 6, capped at 24. Landlord/PM only.
 */
async function getReports(req, res) {
    const user = req.user;
    if (user.role === "TENANT") {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const monthsParam = Number(req.query.months);
    const months = Number.isFinite(monthsParam) && monthsParam > 0 ? Math.min(monthsParam, 24) : 6;
    const propertyIds = await getAccessiblePropertyIds(user.id, user.role);
    if (propertyIds.length === 0) {
        return res.json({ incomeByPropertyMonth: [], delinquencyRate: 0 });
    }
    const now = new Date();
    const rangeStart = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1);
    const payments = await prisma_1.prisma.payment.findMany({
        where: {
            dueDate: { gte: rangeStart },
            lease: { unit: { propertyId: { in: propertyIds } } },
        },
        select: {
            amount: true,
            status: true,
            dueDate: true,
            type: true,
            lease: {
                select: {
                    unit: { select: { property: { select: { id: true, name: true } } } },
                },
            },
        },
    });
    const buckets = new Map();
    for (const p of payments) {
        if (p.status !== "COMPLETED")
            continue;
        const propertyId = p.lease.unit.property.id;
        const propertyName = p.lease.unit.property.name;
        const month = `${p.dueDate.getFullYear()}-${String(p.dueDate.getMonth() + 1).padStart(2, "0")}`;
        const key = `${propertyId}:${month}`;
        const existing = buckets.get(key);
        if (existing) {
            existing.income += Number(p.amount);
        }
        else {
            buckets.set(key, { propertyId, propertyName, month, income: Number(p.amount) });
        }
    }
    const incomeByPropertyMonth = Array.from(buckets.values()).sort((a, b) => a.month === b.month
        ? a.propertyName.localeCompare(b.propertyName)
        : a.month.localeCompare(b.month));
    const pastDueRent = payments.filter((p) => p.type === "RENT" && p.dueDate <= now);
    const delinquentCount = pastDueRent.filter((p) => p.status === "PENDING" || p.status === "FAILED").length;
    const delinquencyRate = pastDueRent.length > 0
        ? Math.round((delinquentCount / pastDueRent.length) * 1000) / 10
        : 0;
    res.json({ incomeByPropertyMonth, delinquencyRate });
}
