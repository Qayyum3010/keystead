import { prisma } from "../lib/prisma";

export type LateFeeType = "NONE" | "FLAT" | "PERCENT";

export type LeaseTermsInput = {
  startDate: Date;
  endDate: Date;
  rentAmount: number;
  rentDueDay: number;
  lateFeeType: LateFeeType;
  lateFeeAmount?: number | null;
  gracePeriodDays: number;
};

export type ValidationResult = { valid: true } | { valid: false; errors: string[] };

/**
 * Pure validation of lease terms — no DB access. Used by both the
 * create/update/renew controllers and the rent-charge/late-fee jobs (Phase 4.5/4.6)
 * so the rules live in exactly one place.
 */
export function validateLeaseTerms(input: LeaseTermsInput): ValidationResult {
  const errors: string[] = [];

  if (input.endDate <= input.startDate) {
    errors.push("endDate must be after startDate");
  }

  if (
    !Number.isInteger(input.rentDueDay) ||
    input.rentDueDay < 1 ||
    input.rentDueDay > 31
  ) {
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
    } else if (input.lateFeeAmount <= 0) {
      errors.push("lateFeeAmount must be positive when lateFeeType is not NONE");
    } else if (input.lateFeeType === "PERCENT" && input.lateFeeAmount > 100) {
      errors.push("lateFeeAmount as a PERCENT must not exceed 100");
    }
  } else if (input.lateFeeAmount) {
    errors.push("lateFeeAmount must not be set when lateFeeType is NONE");
  }

  return errors.length > 0 ? { valid: false, errors } : { valid: true };
}

/**
 * DB-backed check: true if the given unit currently has no ACTIVE lease
 * (optionally excluding one lease id, e.g. the lease being renewed/updated).
 */
export async function isUnitAvailableForNewLease(
  unitId: string,
  excludeLeaseId?: string,
): Promise<boolean> {
  const existing = await prisma.lease.findFirst({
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
export function computeDueDateForMonth(
  rentDueDay: number,
  year: number,
  monthIndex0: number,
): Date {
  const lastDayOfMonth = new Date(year, monthIndex0 + 1, 0).getDate();
  const day = Math.min(rentDueDay, lastDayOfMonth);
  return new Date(year, monthIndex0, day);
}
