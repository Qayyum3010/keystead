"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const leaseService_1 = require("./leaseService");
(0, vitest_1.describe)("validateLeaseTerms", () => {
    const base = {
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        rentAmount: 1500,
        rentDueDay: 1,
        lateFeeType: "NONE",
        gracePeriodDays: 5,
    };
    (0, vitest_1.it)("accepts a valid lease with no late fee", () => {
        (0, vitest_1.expect)((0, leaseService_1.validateLeaseTerms)(base)).toEqual({ valid: true });
    });
    (0, vitest_1.it)("rejects endDate before startDate", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({
            ...base,
            startDate: new Date("2026-12-31"),
            endDate: new Date("2026-01-01"),
        });
        (0, vitest_1.expect)(result.valid).toBe(false);
    });
    (0, vitest_1.it)("rejects rentDueDay out of range", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({ ...base, rentDueDay: 32 });
        (0, vitest_1.expect)(result.valid).toBe(false);
        if (!result.valid) {
            (0, vitest_1.expect)(result.errors).toContain("rentDueDay must be an integer between 1 and 31");
        }
    });
    (0, vitest_1.it)("rejects non-positive rentAmount", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({ ...base, rentAmount: 0 });
        (0, vitest_1.expect)(result.valid).toBe(false);
    });
    (0, vitest_1.it)("requires lateFeeAmount when lateFeeType is FLAT", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({ ...base, lateFeeType: "FLAT" });
        (0, vitest_1.expect)(result.valid).toBe(false);
        if (!result.valid) {
            (0, vitest_1.expect)(result.errors).toContain("lateFeeAmount is required when lateFeeType is not NONE");
        }
    });
    (0, vitest_1.it)("accepts FLAT late fee with a positive amount", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({
            ...base,
            lateFeeType: "FLAT",
            lateFeeAmount: 50,
        });
        (0, vitest_1.expect)(result.valid).toBe(true);
    });
    (0, vitest_1.it)("rejects PERCENT late fee over 100", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({
            ...base,
            lateFeeType: "PERCENT",
            lateFeeAmount: 150,
        });
        (0, vitest_1.expect)(result.valid).toBe(false);
    });
    (0, vitest_1.it)("rejects lateFeeAmount set when lateFeeType is NONE", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({ ...base, lateFeeAmount: 25 });
        (0, vitest_1.expect)(result.valid).toBe(false);
    });
    (0, vitest_1.it)("rejects negative gracePeriodDays", () => {
        const result = (0, leaseService_1.validateLeaseTerms)({ ...base, gracePeriodDays: -1 });
        (0, vitest_1.expect)(result.valid).toBe(false);
    });
});
(0, vitest_1.describe)("computeDueDateForMonth", () => {
    (0, vitest_1.it)("returns the correct date for a normal day/month", () => {
        const date = (0, leaseService_1.computeDueDateForMonth)(15, 2026, 0); // Jan 15, 2026
        (0, vitest_1.expect)(date.getDate()).toBe(15);
        (0, vitest_1.expect)(date.getMonth()).toBe(0);
    });
    (0, vitest_1.it)("clamps day 31 in February to the last valid day", () => {
        const date = (0, leaseService_1.computeDueDateForMonth)(31, 2026, 1); // Feb 2026 (28 days, not a leap year)
        (0, vitest_1.expect)(date.getDate()).toBe(28);
        (0, vitest_1.expect)(date.getMonth()).toBe(1);
    });
    (0, vitest_1.it)("clamps correctly in a leap year February", () => {
        const date = (0, leaseService_1.computeDueDateForMonth)(31, 2028, 1); // Feb 2028 is a leap year (29 days)
        (0, vitest_1.expect)(date.getDate()).toBe(29);
    });
});
