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
 * paymentController.ts/leaseController.ts was before those were supplied).
 * To avoid guessing at that file's content, creation lives here as
 * `POST /listings` with `unitId` in the body instead. Flagged as an
 * intentional, not silent, deviation from the literal Section 7 path —
 * reconcile once units.ts is available.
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

// ── 4.20.2 — Public listing view (no auth) ───────────────────────────────
// GET /public/listings/:id — only returns published listings; an
// unpublished or nonexistent listing id both 404 identically, so a caller
// can't distinguish "doesn't exist" from "exists but is unpublished" (avoids
// leaking draft-listing existence to the public).

export async function getPublicListing(req: Request, res: Response) {
  const { id } = req.params;

  const listing = await prisma.unitListing.findUnique({
    where: { id },
    include: {
      photos: { orderBy: { sortOrder: "asc" } },
      unit: {
        select: {
          unitNumber: true,
          bedrooms: true,
          bathrooms: true,
          sqft: true,
          baseRent: true,
          property: {
            select: { name: true, addressLine1: true, city: true, state: true },
          },
        },
      },
    },
  });

  if (!listing || !listing.isPublished) {
    return res.status(404).json({ error: "Listing not found" });
  }

  res.json({ listing });
}

// ── 4.20.2 — Public lead capture (no auth) ────────────────────────────────
// POST /public/listings/:id/leads — anyone can submit; 404s the same way as
// getPublicListing for unpublished/missing listings. No rate limiting here
// yet (Known Issues: consider adding a lightweight limiter if this becomes
// a spam target, same category as the existing auth/payments rate limits).

export async function submitListingLead(req: Request, res: Response) {
  const { id } = req.params;
  const { name, email, phone, message } = req.body as {
    name?: string;
    email?: string;
    phone?: string;
    message?: string;
  };

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const listing = await prisma.unitListing.findUnique({ where: { id } });
  if (!listing || !listing.isPublished) {
    return res.status(404).json({ error: "Listing not found" });
  }

  const lead = await prisma.listingLead.create({
    data: { unitListingId: id, name, email, phone, message },
  });

  res.status(201).json({ lead });
}

// ── Listing leads (Landlord/PM) — GET /listings/:id/leads ────────────────
// Was in Section 7 alongside the public lead endpoint but not separately
// itemized in the checklist's 4.20.x entries — included here since it's the
// natural read-side counterpart to submitListingLead and without it the
// leads captured above would be write-only.

export async function getListingLeads(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
  if (!listing || !hasAccess) {
    return res.status(404).json({ error: "Listing not found" });
  }

  const leads = await prisma.listingLead.findMany({
    where: { unitListingId: id },
    orderBy: { createdAt: "desc" },
  });

  res.json({ leads });
}
