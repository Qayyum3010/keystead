import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  createMaintenanceRequest,
  createMaintenanceRequestSchema,
  listMaintenanceRequests,
  getMaintenanceRequest,
  updateMaintenanceStatus,
  updateMaintenanceStatusSchema,
  assignMaintenanceRequest,
  assignMaintenanceRequestSchema,
  addMaintenancePhoto,
  addMaintenancePhotoSchema,
  addMaintenanceComment,
  addMaintenanceCommentSchema,
} from "../controllers/maintenanceController";

const router = Router();

router.get("/", requireAuth, listMaintenanceRequests);
router.get("/:id", requireAuth, getMaintenanceRequest);
router.post(
  "/",
  requireAuth,
  validate(createMaintenanceRequestSchema),
  createMaintenanceRequest,
);
router.patch(
  "/:id/status",
  requireAuth,
  validate(updateMaintenanceStatusSchema),
  updateMaintenanceStatus,
);
router.post(
  "/:id/assign",
  requireAuth,
  validate(assignMaintenanceRequestSchema),
  assignMaintenanceRequest,
);
router.post(
  "/:id/photos",
  requireAuth,
  validate(addMaintenancePhotoSchema),
  addMaintenancePhoto,
);
router.post(
  "/:id/comments",
  requireAuth,
  validate(addMaintenanceCommentSchema),
  addMaintenanceComment,
);

export default router;
