// backend/src/routes/applications.ts
import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  generateApplicationLink,
  generateApplicationLinkSchema,
  getPublicApplication,
  submitApplication,
  submitApplicationSchema,
  listApplications,
  getApplication,
  updateApplicationStatus,
  updateApplicationStatusSchema,
  convertApplicationToLease,
  convertApplicationSchema,
} from "../controllers/applicationController";

const router = Router();

// Mounted at "/applications" in index.ts — all behind requireAuth.
router.post(
  "/generate-link",
  requireAuth,
  validate(generateApplicationLinkSchema),
  generateApplicationLink,
);
router.get("/", requireAuth, listApplications);
router.get("/:id", requireAuth, getApplication);
router.patch(
  "/:id/status",
  requireAuth,
  validate(updateApplicationStatusSchema),
  updateApplicationStatus,
);
router.post(
  "/:id/convert-to-lease",
  requireAuth,
  validate(convertApplicationSchema),
  convertApplicationToLease,
);

export default router;

// Sub-router mounted at "/public/apply" in index.ts — no auth.
export const publicApplicationsRouter = Router();

publicApplicationsRouter.get("/:token", getPublicApplication);
publicApplicationsRouter.post(
  "/:token",
  validate(submitApplicationSchema),
  submitApplication,
);
