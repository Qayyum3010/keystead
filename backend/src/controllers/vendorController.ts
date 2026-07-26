// backend/src/controllers/vendorController.ts
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";

// Vendors are a lightweight private contact list scoped to the landlord
// who created them — Section 9 confirms this is not a marketplace, so
// there's no PM/tenant visibility to worry about, unlike most other
// resources in this app. Landlord-only, full stop.

export async function listVendors(req: Request, res: Response) {
  const user = req.user!;
  if (user.role !== "LANDLORD") {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  const vendors = await prisma.vendor.findMany({
    where: { landlordId: user.id },
    orderBy: { createdAt: "desc" },
  });

  res.json({ vendors });
}

export const createVendorSchema = z.object({
  name: z.string().min(1),
  trade: z.string().optional(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

export async function createVendor(req: Request, res: Response) {
  const user = req.user!;
  if (user.role !== "LANDLORD") {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  const data = req.body as z.infer<typeof createVendorSchema>;
  const vendor = await prisma.vendor.create({
    data: { landlordId: user.id, ...data },
  });

  res.status(201).json({ vendor });
}

export const updateVendorSchema = z.object({
  name: z.string().min(1).optional(),
  trade: z.string().optional(),
  phone: z.string().optional(),
  notes: z.string().optional(),
});

export async function updateVendor(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const vendor = await prisma.vendor.findUnique({ where: { id } });
  if (!vendor || vendor.landlordId !== user.id) {
    return res.status(404).json({ error: "Vendor not found" });
  }

  const data = req.body as z.infer<typeof updateVendorSchema>;
  const updated = await prisma.vendor.update({ where: { id }, data });

  res.json({ vendor: updated });
}

export async function deleteVendor(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const vendor = await prisma.vendor.findUnique({ where: { id } });
  if (!vendor || vendor.landlordId !== user.id) {
    return res.status(404).json({ error: "Vendor not found" });
  }

  await prisma.vendor.delete({ where: { id } });
  res.status(204).send();
}
