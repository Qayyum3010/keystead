import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import {
  createListing,
  updateListing,
  publishListing,
  unpublishListing,
} from "../controllers/listingController";

const router = Router();

router.post("/", requireAuth, createListing);
router.patch("/:id", requireAuth, updateListing);
router.post("/:id/publish", requireAuth, publishListing);
router.post("/:id/unpublish", requireAuth, unpublishListing);

export default router;
