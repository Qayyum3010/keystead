"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyLateFees = applyLateFees;
const prisma_1 = require("../lib/prisma");
/**
 * Scans PENDING RENT payments whose grace period has elapsed and appends a
 * LATE_FEE Payment row for the lease's configured fee (FLAT amount or
 * PERCENT of the original rent amount). Idempotent: a late fee is only
 * created once per overdue rent payment — re-runs (or a missed cron tick)
 * won't duplicate charges. Leases with lateFeeType "NONE" are skipped.
 *
 * NOTE (schema gap, flagged in Section 16): there's no FK linking a
 * LATE_FEE payment back to the RENT payment it was charged against, so the
 * idempotency check matches on `notes` containing the source payment's id.
 * A dedicated `relatedPaymentId` column would be a cleaner future fix.
 */
async function applyLateFees(referenceDate = new Date()) {
    const overduePayments = await prisma_1.prisma.payment.findMany({
        where: {
            type: "RENT",
            status: "PENDING",
        },
        include: { lease: true },
    });
    const result = {
        checked: 0,
        created: 0,
        skipped: 0,
        errors: [],
    };
    for (const payment of overduePayments) {
        const lease = payment.lease;
        // Only ever apply late fees to leases that are still active.
        if (lease.status !== "ACTIVE") {
            continue;
        }
        const graceDeadline = new Date(payment.dueDate);
        graceDeadline.setDate(graceDeadline.getDate() + lease.gracePeriodDays);
        if (referenceDate <= graceDeadline) {
            continue;
        }
        result.checked++;
        try {
            if (lease.lateFeeType === "NONE") {
                result.skipped++;
                continue;
            }
            const marker = `Late fee for payment ${payment.id}`;
            const existing = await prisma_1.prisma.payment.findFirst({
                where: {
                    leaseId: lease.id,
                    type: "LATE_FEE",
                    notes: marker,
                },
                select: { id: true },
            });
            if (existing) {
                result.skipped++;
                continue;
            }
            const rentAmount = Number(payment.amount);
            const lateFeeConfig = Number(lease.lateFeeAmount ?? 0);
            const feeAmount = lease.lateFeeType === "PERCENT"
                ? Math.round(((rentAmount * lateFeeConfig) / 100) * 100) / 100
                : lateFeeConfig;
            if (feeAmount <= 0) {
                result.skipped++;
                continue;
            }
            await prisma_1.prisma.payment.create({
                data: {
                    leaseId: lease.id,
                    amount: feeAmount,
                    type: "LATE_FEE",
                    method: "OTHER", // placeholder, same convention as generateRentCharges (4.5.1)
                    status: "PENDING",
                    dueDate: payment.dueDate,
                    notes: marker,
                },
            });
            result.created++;
        }
        catch (err) {
            result.errors.push({
                paymentId: payment.id,
                message: err instanceof Error ? err.message : "Unknown error",
            });
        }
    }
    return result;
}
// Allow running standalone: `npx tsx src/jobs/applyLateFees.ts`
if (require.main === module) {
    applyLateFees()
        .then((result) => {
        console.log("[applyLateFees] Run complete:", result);
        process.exit(result.errors.length > 0 ? 1 : 0);
    })
        .catch((err) => {
        console.error("[applyLateFees] Fatal error:", err);
        process.exit(1);
    });
}
