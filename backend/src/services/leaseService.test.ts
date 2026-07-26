import { describe, it, expect } from "vitest";
import { validateLeaseTerms, computeDueDateForMonth } from "./leaseService";

describe("validateLeaseTerms", () => {
  const base = {
    startDate: new Date("2026-01-01"),
    endDate: new Date("2026-12-31"),
    rentAmount: 1500,
    rentDueDay: 1,
    lateFeeType: "NONE" as const,
    gracePeriodDays: 5,
  };

  it("accepts a valid lease with no late fee", () => {
    expect(validateLeaseTerms(base)).toEqual({ valid: true });
  });

  it("rejects endDate before startDate", () => {
    const result = validateLeaseTerms({
      ...base,
      startDate: new Date("2026-12-31"),
      endDate: new Date("2026-01-01"),
    });
    expect(result.valid).toBe(false);
  });

  it("rejects rentDueDay out of range", () => {
    const result = validateLeaseTerms({ ...base, rentDueDay: 32 });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors).toContain("rentDueDay must be an integer between 1 and 31");
    }
  });

  it("rejects non-positive rentAmount", () => {
    const result = validateLeaseTerms({ ...base, rentAmount: 0 });
    expect(result.valid).toBe(false);
  });

  it("requires lateFeeAmount when lateFeeType is FLAT", () => {
    const result = validateLeaseTerms({ ...base, lateFeeType: "FLAT" });
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors).toContain(
        "lateFeeAmount is required when lateFeeType is not NONE",
      );
    }
  });

  it("accepts FLAT late fee with a positive amount", () => {
    const result = validateLeaseTerms({
      ...base,
      lateFeeType: "FLAT",
      lateFeeAmount: 50,
    });
    expect(result.valid).toBe(true);
  });

  it("rejects PERCENT late fee over 100", () => {
    const result = validateLeaseTerms({
      ...base,
      lateFeeType: "PERCENT",
      lateFeeAmount: 150,
    });
    expect(result.valid).toBe(false);
  });

  it("rejects lateFeeAmount set when lateFeeType is NONE", () => {
    const result = validateLeaseTerms({ ...base, lateFeeAmount: 25 });
    expect(result.valid).toBe(false);
  });

  it("rejects negative gracePeriodDays", () => {
    const result = validateLeaseTerms({ ...base, gracePeriodDays: -1 });
    expect(result.valid).toBe(false);
  });
});

describe("computeDueDateForMonth", () => {
  it("returns the correct date for a normal day/month", () => {
    const date = computeDueDateForMonth(15, 2026, 0); // Jan 15, 2026
    expect(date.getDate()).toBe(15);
    expect(date.getMonth()).toBe(0);
  });

  it("clamps day 31 in February to the last valid day", () => {
    const date = computeDueDateForMonth(31, 2026, 1); // Feb 2026 (28 days, not a leap year)
    expect(date.getDate()).toBe(28);
    expect(date.getMonth()).toBe(1);
  });

  it("clamps correctly in a leap year February", () => {
    const date = computeDueDateForMonth(31, 2028, 1); // Feb 2028 is a leap year (29 days)
    expect(date.getDate()).toBe(29);
  });
});
