import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";

export const createUnitSchema = z.object({
  propertyId: z.string().min(1),
  unitNumber: z.string().min(1),
  bedrooms: z.number().int().min(0),
  bathrooms: z.number().min(0),
  sqft: z.number().int().positive().optional(),
  baseRent: z.number().positive(),
});

export const updateUnitSchema = z.object({
  unitNumber: z.string().min(1).optional(),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().min(0).optional(),
  sqft: z.number().int().positive().optional(),
  baseRent: z.number().positive().optional(),
  status: z.enum(["VACANT", "OCCUPIED", "MAINTENANCE"]).optional(),
});

// GET /units?propertyId=...
export async function listUnits(req: Request, res: Response) {
  const user = req.user!;
  const propertyId = req.query.propertyId as string | undefined;

  if (!propertyId) {
    return res.status(400).json({ error: "propertyId query param is required" });
  }

  const hasAccess = await userHasPropertyAccess(user, propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  const units = await prisma.unit.findMany({
    where: { propertyId },
    orderBy: { unitNumber: "asc" },
  });

  return res.json({ units });
}


export async function getUnit(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const unit = await prisma.unit.findUnique({ where: { id } });
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  return res.json({ unit });
}

// POST /units
export async function createUnit(req: Request, res: Response) {
  const user = req.user!;
  const data = req.body as z.infer<typeof createUnitSchema>;

  const hasAccess = await userHasPropertyAccess(user, data.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  const existing = await prisma.unit.findUnique({
    where: {
      propertyId_unitNumber: {
        propertyId: data.propertyId,
        unitNumber: data.unitNumber,
      },
    },
  });
  if (existing) {
    return res
      .status(409)
      .json({ error: "A unit with this number already exists on this property" });
  }

  const unit = await prisma.unit.create({
    data: {
      propertyId: data.propertyId,
      unitNumber: data.unitNumber,
      bedrooms: data.bedrooms,
      bathrooms: data.bathrooms,
      sqft: data.sqft,
      baseRent: data.baseRent,
    },
  });

  return res.status(201).json({ unit });
}

// PATCH /units/:id
export async function updateUnit(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const data = req.body as z.infer<typeof updateUnitSchema>;

  const unit = await prisma.unit.findUnique({ where: { id } });
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  const updated = await prisma.unit.update({ where: { id }, data });
  return res.json({ unit: updated });
}

// DELETE /units/:id — blocked if active lease
export async function deleteUnit(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const unit = await prisma.unit.findUnique({ where: { id } });
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this property" });
  }

  const activeLeaseCount = await prisma.lease.count({
    where: { unitId: id, status: "ACTIVE" },
  });
  if (activeLeaseCount > 0) {
    return res.status(400).json({
      error: "Cannot delete a unit with an active lease. Terminate the lease first.",
    });
  }

  await prisma.unit.delete({ where: { id } });
  return res.status(204).send();
}
