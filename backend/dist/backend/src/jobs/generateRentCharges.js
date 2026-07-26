"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRentCharges = generateRentCharges;
const prisma_1 = require("../lib/prisma");
const leaseService_1 = require("../services/leaseService");
/**
 * For every ACTIVE lease, ensures a "due" rent Payment row exists for the
 * given month/year (defaults to now). Idempotent: if a RENT payment already
 * exists for that lease with the same dueDate, it's skipped rather than
 * duplicated — safe to re-run manually or after a missed cron tick.
 */
async function generateRentCharges(referenceDate = new Date()) {
    const year = referenceDate.getFullYear();
    const monthIndex0 = referenceDate.getMonth();
    const activeLeases = await prisma_1.prisma.lease.findMany({
        where: { status: "ACTIVE" },
    });
    const result = {
        checked: activeLeases.length,
        created: 0,
        skipped: 0,
        errors: [],
    };
    for (const lease of activeLeases) {
        try {
            const dueDate = (0, leaseService_1.computeDueDateForMonth)(lease.rentDueDay, year, monthIndex0);
            // Don't generate a charge before the lease has started or after it ends.
            if (dueDate < lease.startDate || dueDate > lease.endDate) {
                result.skipped++;
                continue;
            }
            const existing = await prisma_1.prisma.payment.findFirst({
                where: {
                    leaseId: lease.id,
                    type: "RENT",
                    dueDate,
                },
                select: { id: true },
            });
            if (existing) {
                result.skipped++;
                continue;
            }
            await prisma_1.prisma.payment.create({
                data: {
                    leaseId: lease.id,
                    amount: lease.rentAmount,
                    type: "RENT",
                    method: "OTHER", // placeholder until an actual payment method is recorded
                    status: "PENDING",
                    dueDate,
                },
            });
            result.created++;
        }
        catch (err) {
            result.errors.push({
                leaseId: lease.id,
                message: err instanceof Error ? err.message : "Unknown error",
            });
        }
    }
    return result;
}
// Allow running standalone: `npx tsx src/jobs/generateRentCharges.ts`
if (require.main === module) {
    generateRentCharges()
        .then((result) => {
        console.log("[generateRentCharges] Run complete:", result);
        process.exit(result.errors.length > 0 ? 1 : 0);
    })
        .catch((err) => {
        console.error("[generateRentCharges] Fatal error:", err);
        process.exit(1);
    });
}
