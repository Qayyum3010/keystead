"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createListing = createListing;
exports.updateListing = updateListing;
exports.publishListing = publishListing;
exports.unpublishListing = unpublishListing;
exports.getPublicListing = getPublicListing;
exports.submitListingLead = submitListingLead;
exports.getListingLeads = getListingLeads;
const prisma_1 = require("../lib/prisma");
const propertyAccessService_1 = require("../services/propertyAccessService");
async function getUnitPropertyId(unitId) {
    const unit = await prisma_1.prisma.unit.findUnique({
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
async function createListing(req, res) {
    const user = req.user;
    const { unitId, description } = req.body;
    if (!unitId) {
        return res.status(400).json({ error: "unitId is required" });
    }
    const propertyId = await getUnitPropertyId(unitId);
    if (!propertyId) {
        return res.status(404).json({ error: "Unit not found" });
    }
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, propertyId);
    if (!hasAccess) {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const existing = await prisma_1.prisma.unitListing.findUnique({ where: { unitId } });
    if (existing) {
        return res.status(409).json({ error: "A listing already exists for this unit" });
    }
    const listing = await prisma_1.prisma.unitListing.create({
        data: { unitId, description },
    });
    res.status(201).json({ listing });
}
async function getListingWithAccessCheck(listingId, user) {
    const listing = await prisma_1.prisma.unitListing.findUnique({
        where: { id: listingId },
        include: { unit: { select: { propertyId: true } } },
    });
    if (!listing)
        return { listing: null, hasAccess: false };
    const hasAccess = await (0, propertyAccessService_1.userHasPropertyAccess)(user, listing.unit.propertyId);
    return { listing, hasAccess };
}
async function updateListing(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { description } = req.body;
    const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
    if (!listing || !hasAccess) {
        return res.status(404).json({ error: "Listing not found" });
    }
    const updated = await prisma_1.prisma.unitListing.update({
        where: { id },
        data: { description },
    });
    res.json({ listing: updated });
}
async function publishListing(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
    if (!listing || !hasAccess) {
        return res.status(404).json({ error: "Listing not found" });
    }
    const updated = await prisma_1.prisma.unitListing.update({
        where: { id },
        data: { isPublished: true, publishedAt: new Date() },
    });
    res.json({ listing: updated });
}
async function unpublishListing(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
    if (!listing || !hasAccess) {
        return res.status(404).json({ error: "Listing not found" });
    }
    const updated = await prisma_1.prisma.unitListing.update({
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
async function getPublicListing(req, res) {
    const { id } = req.params;
    const listing = await prisma_1.prisma.unitListing.findUnique({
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
async function submitListingLead(req, res) {
    const { id } = req.params;
    const { name, email, phone, message } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: "name and email are required" });
    }
    const listing = await prisma_1.prisma.unitListing.findUnique({ where: { id } });
    if (!listing || !listing.isPublished) {
        return res.status(404).json({ error: "Listing not found" });
    }
    const lead = await prisma_1.prisma.listingLead.create({
        data: { unitListingId: id, name, email, phone, message },
    });
    res.status(201).json({ lead });
}
// ── Listing leads (Landlord/PM) — GET /listings/:id/leads ────────────────
// Was in Section 7 alongside the public lead endpoint but not separately
// itemized in the checklist's 4.20.x entries — included here since it's the
// natural read-side counterpart to submitListingLead and without it the
// leads captured above would be write-only.
async function getListingLeads(req, res) {
    const user = req.user;
    const { id } = req.params;
    const { listing, hasAccess } = await getListingWithAccessCheck(id, user);
    if (!listing || !hasAccess) {
        return res.status(404).json({ error: "Listing not found" });
    }
    const leads = await prisma_1.prisma.listingLead.findMany({
        where: { unitListingId: id },
        orderBy: { createdAt: "desc" },
    });
    res.json({ leads });
}
