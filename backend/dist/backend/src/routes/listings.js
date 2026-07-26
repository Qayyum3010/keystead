"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicListingsRouter = void 0;
const express_1 = require("express");
const requireAuth_1 = require("../middleware/requireAuth");
const listingController_1 = require("../controllers/listingController");
const router = (0, express_1.Router)();
// Mounted at "/listings" in index.ts — all behind requireAuth.
router.post("/", requireAuth_1.requireAuth, listingController_1.createListing);
router.patch("/:id", requireAuth_1.requireAuth, listingController_1.updateListing);
router.post("/:id/publish", requireAuth_1.requireAuth, listingController_1.publishListing);
router.post("/:id/unpublish", requireAuth_1.requireAuth, listingController_1.unpublishListing);
router.get("/:id/leads", requireAuth_1.requireAuth, listingController_1.getListingLeads);
exports.default = router;
// Sub-router mounted at "/public/listings" in index.ts — no auth.
exports.publicListingsRouter = (0, express_1.Router)();
exports.publicListingsRouter.get("/:id", listingController_1.getPublicListing);
exports.publicListingsRouter.post("/:id/leads", listingController_1.submitListingLead);
