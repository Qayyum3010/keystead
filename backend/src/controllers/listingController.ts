import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";

async function getUnitPropertyId(unitId: string): Promise<string | null> {
  const unit = await prisma.unit.findUnique({
    where: { id: unitId },
    select: { propertyId: true },
  });
  return unit?.propertyId ?? null;
}

/**
 * Section 7's spec has creation at `POST /units/:unitId/listing`, which
 * would mean adding a route to the existing units.ts — a file not in this
 * session's context either (same missing-content situation as
 * paymentController.ts/leaseController.ts). To avoid guessing at that
 * file's content, creation lives here as `POST /listings` with `unitId` in
 * the body instead. Flagged as an intentional, not silent, deviation from
 * the literal Section 7 path — reconcile once units.ts is available.
 */
export async function createListing(req: Request, res: Response) {
  const user = req.user!;
  const { unitId, description } = req.body as { unitId: string; description?: string };

  if (!unitId) {
    return res.status(400).json({ error: "unitId is required" });
  }

  const propertyId = await getUnitPropertyId(unitId);
  if (!propertyId) {
    return res.status(404).json({ error: "Unit not found" });
  }

  const hasAccess = await userHasPropertyAccess(user, propertyId);
  if (!hasAccess) {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  const existing = await prisma.unitListing.findUnique({ where: { unitId } });
  if (existing) {
    return res.status(409).json({ error: "A listing already exists for this unit" });
  }

  const listing = await prisma.unitListing.create({
    data: { unitId, description },
  });

  res.status(201).json({ listing });
}

async function getListingWithAccessCheck(
  listingId: string,
  user: { id: string; role: string },
) {
  const listing = await prisma.unitListing.findUnique({
    where: { id: listingId },
    include: { unit: { select: { propertyId: true } } },
  });

  if (!listing) return { listing: null, hasAccess: false };

  const hasAccess = await userHasPropertyAccess(user, listing.unit.propertyId);
  return { listing, hasAccess };
}

export async function updateListing(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { description } = req.body as { description?: string };

  const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
  if (!listing || !hasAccess) {
    return res.status(404).json({ error: "Listing not found" });
  }

  const updated = await prisma.unitListing.update({
    where: { id },
    data: { description },
  });

  res.json({ listing: updated });
}

export async function publishListing(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
  if (!listing || !hasAccess) {
    return res.status(404).json({ error: "Listing not found" });
  }

  const updated = await prisma.unitListing.update({
    where: { id },
    data: { isPublished: true, publishedAt: new Date() },
  });

  res.json({ listing: updated });
}

export async function unpublishListing(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
  if (!listing || !hasAccess) {
    return res.status(404).json({ error: "Listing not found" });
  }

  const updated = await prisma.unitListing.update({
    where: { id },
    data: { isPublished: false, publishedAt: null },
  });

  res.json({ listing: updated });
}
