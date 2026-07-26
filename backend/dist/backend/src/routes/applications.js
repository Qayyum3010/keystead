"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicApplicationsRouter = void 0;
// backend/src/routes/applications.ts
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const requireAuth_1 = require("../middleware/requireAuth");
const applicationController_1 = require("../controllers/applicationController");
const router = (0, express_1.Router)();
// Mounted at "/applications" in index.ts — all behind requireAuth.
router.post("/generate-link", requireAuth_1.requireAuth, (0, validate_1.validate)(applicationController_1.generateApplicationLinkSchema), applicationController_1.generateApplicationLink);
router.get("/", requireAuth_1.requireAuth, applicationController_1.listApplications);
router.patch("/:id/status", requireAuth_1.requireAuth, (0, validate_1.validate)(applicationController_1.updateApplicationStatusSchema), applicationController_1.updateApplicationStatus);
router.post("/:id/convert-to-lease", requireAuth_1.requireAuth, (0, validate_1.validate)(applicationController_1.convertApplicationSchema), applicationController_1.convertApplicationToLease);
exports.default = router;
// Sub-router mounted at "/public/apply" in index.ts — no auth.
exports.publicApplicationsRouter = (0, express_1.Router)();
exports.publicApplicationsRouter.get("/:token", applicationController_1.getPublicApplication);
exports.publicApplicationsRouter.post("/:token", (0, validate_1.validate)(applicationController_1.submitApplicationSchema), applicationController_1.submitApplication);
