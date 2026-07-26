import type { Request, Response } from "express";
import { z } from "zod";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "../lib/supabase";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";

/**
 * Stub for tenant invite generation, called from full lease creation logic in Phase 4.
 * Creates (or reuses) a Supabase Auth + Prisma user for the tenant email, unconfirmed
 * until they accept via /auth/accept-invite (3.8.1).
 */
export async function generateTenantInvite(email: string, fullName: string) {
  let tenant = await prisma.user.findUnique({ where: { email } });

  if (!tenant) {
    const tempPassword = randomUUID();
    const { data: authData, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: tempPassword,
      email_confirm: false,
    });

    if (error || !authData.user) {
      throw new Error(`Failed to create tenant invite user: ${error?.message}`);
    }

    tenant = await prisma.user.create({
      data: {
        id: authData.user.id,
        email,
        passwordHash: "managed-by-supabase-auth",
        fullName,
        role: "TENANT",
        emailVerified: false,
      },
    });
  }

  // TODO (Phase 10): send real invite email via Resend
  console.log(`[INVITE STUB] Would email ${email} a tenant invite/accept link`);

  return tenant;
}

export const createLeaseSchema = z.object({
  unitId: z.string().min(1),
  tenantEmail: z.string().email(),
  tenantFullName: z.string().min(1),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  rentAmount: z.number().positive(),
  depositAmount: z.number().min(0).optional(),
  rentDueDay: z.number().int().min(1).max(31),
  lateFeeType: z.enum(["NONE", "FLAT", "PERCENT"]).default("NONE"),
  lateFeeAmount: z.number().min(0).optional(),
  gracePeriodDays: z.number().int().min(0).default(0),
});

export async function createLease(req: Request, res: Response) {
  const user = req.user!;
  const data = req.body as z.infer<typeof createLeaseSchema>;

  const unit = await prisma.unit.findUnique({ where: { id: data.unitId } });
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  const existingActiveLease = await prisma.lease.findFirst({
    where: { unitId: data.unitId, status: "ACTIVE" },
  });
  if (existingActiveLease) {
    return res.status(409).json({ error: "This unit already has an active lease" });
  }

  if (data.endDate <= data.startDate) {
    return res.status(400).json({ error: "endDate must be after startDate" });
  }

  const tenant = await generateTenantInvite(data.tenantEmail, data.tenantFullName);

  const lease = await prisma.lease.create({
    data: {
      unitId: data.unitId,
      tenantId: tenant.id,
      startDate: data.startDate,
      endDate: data.endDate,
      rentAmount: data.rentAmount,
      depositAmount: data.depositAmount,
      rentDueDay: data.rentDueDay,
      lateFeeType: data.lateFeeType,
      lateFeeAmount: data.lateFeeAmount,
      gracePeriodDays: data.gracePeriodDays,
      status: "ACTIVE",
    },
  });

  await prisma.unit.update({
    where: { id: data.unitId },
    data: { status: "OCCUPIED" },
  });

  return res.status(201).json({ lease });
}
