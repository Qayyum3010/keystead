"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLeaseTerms = validateLeaseTerms;
exports.isUnitAvailableForNewLease = isUnitAvailableForNewLease;
exports.computeDueDateForMonth = computeDueDateForMonth;
const prisma_1 = require("../lib/prisma");
/**
 * Pure validation of lease terms — no DB access. Used by both the
 * create/update/renew controllers and the rent-charge/late-fee jobs (Phase 4.5/4.6)
 * so the rules live in exactly one place.
 */
function validateLeaseTerms(input) {
    const errors = [];
    if (input.endDate <= input.startDate) {
        errors.push("endDate must be after startDate");
    }
    if (!Number.isInteger(input.rentDueDay) ||
        input.rentDueDay < 1 ||
        input.rentDueDay > 31) {
        errors.push("rentDueDay must be an integer between 1 and 31");
    }
    if (input.rentAmount <= 0) {
        errors.push("rentAmount must be positive");
    }
    if (input.gracePeriodDays < 0 || !Number.isInteger(input.gracePeriodDays)) {
        errors.push("gracePeriodDays must be a non-negative integer");
    }
    if (input.lateFeeType !== "NONE") {
        if (input.lateFeeAmount === undefined || input.lateFeeAmount === null) {
            errors.push("lateFeeAmount is required when lateFeeType is not NONE");
        }
        else if (input.lateFeeAmount <= 0) {
            errors.push("lateFeeAmount must be positive when lateFeeType is not NONE");
        }
        else if (input.lateFeeType === "PERCENT" && input.lateFeeAmount > 100) {
            errors.push("lateFeeAmount as a PERCENT must not exceed 100");
        }
    }
    else if (input.lateFeeAmount) {
        errors.push("lateFeeAmount must not be set when lateFeeType is NONE");
    }
    return errors.length > 0 ? { valid: false, errors } : { valid: true };
}
/**
 * DB-backed check: true if the given unit currently has no ACTIVE lease
 * (optionally excluding one lease id, e.g. the lease being renewed/updated).
 */
async function isUnitAvailableForNewLease(unitId, excludeLeaseId) {
    const existing = await prisma_1.prisma.lease.findFirst({
        where: {
            unitId,
            status: "ACTIVE",
            ...(excludeLeaseId && { id: { not: excludeLeaseId } }),
        },
        select: { id: true },
    });
    return !existing;
}
/**
 * Given a lease's rentDueDay and a reference month/year, returns the Date
 * the rent charge is due that month. Clamps to the last day of the month
 * if rentDueDay exceeds the month's length (e.g. 31 in February).
 * Used by the rent-charge job (4.5.1).
 */
function computeDueDateForMonth(rentDueDay, year, monthIndex0) {
    const lastDayOfMonth = new Date(year, monthIndex0 + 1, 0).getDate();
    const day = Math.min(rentDueDay, lastDayOfMonth);
    return new Date(year, monthIndex0, day);
}
