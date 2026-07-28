import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import {
  createListing,
  updateListing,
  publishListing,
  unpublishListing,
  getListing,
  addListingPhoto,
  getPublicListing,
  submitListingLead,
  getListingLeads,
} from "../controllers/listingController";

const router = Router();

// Mounted at "/listings" in index.ts — all behind requireAuth.
router.get("/:id", requireAuth, getListing);
router.post("/", requireAuth, createListing);
router.patch("/:id", requireAuth, updateListing);
router.post("/:id/photos", requireAuth, addListingPhoto);
router.post("/:id/publish", requireAuth, publishListing);
router.post("/:id/unpublish", requireAuth, unpublishListing);
router.get("/:id/leads", requireAuth, getListingLeads);

export default router;

// Sub-router mounted at "/public/listings" in index.ts — no auth.
export const publicListingsRouter = Router();

publicListingsRouter.get("/:id", getPublicListing);
publicListingsRouter.post("/:id/leads", submitListingLead);
