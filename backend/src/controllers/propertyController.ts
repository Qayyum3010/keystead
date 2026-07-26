import type { Request, Response } from "express";
import { z } from "zod";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "../lib/supabase";
import { prisma } from "../lib/prisma";

export const inviteManagerSchema = z.object({
  email: z.string().email(),
});

export async function inviteManager(req: Request, res: Response) {
  const { id: propertyId } = req.params;
  const { email } = req.body as z.infer<typeof inviteManagerSchema>;
  const inviterId = req.user!.id;

  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property || property.landlordId !== inviterId) {
    return res
      .status(403)
      .json({ error: "Not authorized to invite managers for this property" });
  }

  let invitedUser = await prisma.user.findUnique({ where: { email } });

  if (!invitedUser) {
    const tempPassword = randomUUID();
    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email,
        password: tempPassword,
        email_confirm: false,
      });

    if (authError || !authData.user) {
      return res
        .status(400)
        .json({ error: authError?.message ?? "Failed to create invited user" });
    }

    invitedUser = await prisma.user.create({
      data: {
        id: authData.user.id,
        email,
        passwordHash: "managed-by-supabase-auth",
        fullName: email.split("@")[0],
        role: "PROPERTY_MANAGER",
        emailVerified: false,
      },
    });
  }

  const existingAssignment = await prisma.propertyManager.findUnique({
    where: { userId_propertyId: { userId: invitedUser.id, propertyId } },
  });
  if (existingAssignment) {
    return res
      .status(409)
      .json({ error: "This user is already invited or assigned to this property" });
  }

  const assignment = await prisma.propertyManager.create({
    data: {
      userId: invitedUser.id,
      propertyId,
      invitedBy: inviterId,
      status: "PENDING",
    },
  });

  // TODO (Phase 10): send actual invite email via Resend with an accept-invite link
  console.log(
    `[INVITE STUB] Would email ${email} an invite link for property ${propertyId}`,
  );

  return res.status(201).json(assignment);
}
