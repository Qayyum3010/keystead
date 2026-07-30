import type { Request, Response } from "express";
import { z } from "zod";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "../lib/supabase";
import { prisma } from "../lib/prisma";

// ── Schemas ──────────────────────────────────────────────

export const inviteManagerSchema = z.object({
  email: z.string().email(),
});

export const createPropertySchema = z.object({
  name: z.string().min(1),
  addressLine1: z.string().min(1),
  addressLine2: z.string().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  postalCode: z.string().min(1),
  country: z.string().optional(),
  currency: z.string().optional(),
});

export const updatePropertySchema = createPropertySchema.partial().extend({
  photoUrl: z.string().url().nullable().optional(),
});

// ── Invite manager (existing, unchanged) ────────────────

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

  console.log(`[INVITE STUB] Property manager invite for ${email} on property ${propertyId}`);

  return res.status(201).json({ assignment });
}

// ── List (4.1.1) ─────────────────────────────────────────

export async function listProperties(req: Request, res: Response) {
  const user = req.user!;

  if (user.role === "LANDLORD") {
    const properties = await prisma.property.findMany({
      where: { landlordId: user.id },
      orderBy: { createdAt: "desc" },
    });
    return res.json({ properties });
  }

  if (user.role === "PROPERTY_MANAGER") {
    const properties = await prisma.property.findMany({
      where: {
        propertyManagers: {
          some: { userId: user.id, status: "ACTIVE" },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return res.json({ properties });
  }

  return res.status(403).json({ error: "Insufficient permissions for this action" });
}

// ── Create (4.1.1) ───────────────────────────────────────

export async function createProperty(req: Request, res: Response) {
  const user = req.user!;
  const data = req.body as z.infer<typeof createPropertySchema>;

  const property = await prisma.property.create({
    data: {
      landlordId: user.id,
      name: data.name,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      country: data.country ?? "US",
      currency: data.currency ?? "USD",
    },
  });

  return res.status(201).json({ property });
}

// ── Update (4.1.2) ───────────────────────────────────────

export async function updateProperty(req: Request, res: Response) {
  const { id: propertyId } = req.params;
  const data = req.body as z.infer<typeof updatePropertySchema>;

  const property = await prisma.property.update({
    where: { id: propertyId },
    data,
  });

  return res.json({ property });
}

// ── Delete (4.1.2) — blocked if active leases ───────────

export async function deleteProperty(req: Request, res: Response) {
  const { id: propertyId } = req.params;

  const activeLeaseCount = await prisma.lease.count({
    where: {
      status: "ACTIVE",
      unit: { propertyId },
    },
  });

  if (activeLeaseCount > 0) {
    return res.status(400).json({
      error: "Cannot delete a property with active leases. Terminate leases first.",
    });
  }

  await prisma.property.delete({ where: { id: propertyId } });
  return res.status(204).send();
}

// ── Archive (4.1.3) ──────────────────────────────────────

export async function archiveProperty(req: Request, res: Response) {
  const { id: propertyId } = req.params;

  const property = await prisma.property.update({
    where: { id: propertyId },
    data: { isArchived: true },
  });

  return res.json({ property });
}

