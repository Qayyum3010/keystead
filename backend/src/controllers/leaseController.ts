import { randomUUID } from "crypto";
import { supabaseAdmin } from "../lib/supabase";
import { prisma } from "../lib/prisma";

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

  // TODO (Phase 4): call this from actual POST /leases once built
  // TODO (Phase 10): send real invite email via Resend
  console.log(`[INVITE STUB] Would email ${email} a tenant invite/accept link`);

  return tenant;
}
