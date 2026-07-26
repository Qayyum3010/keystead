import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import { requireRole } from "../middleware/requireRole";
import { requirePropertyAccess } from "../middleware/requirePropertyAccess";
import {
  inviteManager,
  inviteManagerSchema,
  listProperties,
  createProperty,
  createPropertySchema,
  updateProperty,
  updatePropertySchema,
  deleteProperty,
  archiveProperty,
} from "../controllers/propertyController";

const router = Router();

router.get("/", requireAuth, listProperties);

router.post(
  "/",
  requireAuth,
  requireRole("LANDLORD"),
  validate(createPropertySchema),
  createProperty,
);

router.patch(
  "/:id",
  requireAuth,
  requirePropertyAccess,
  validate(updatePropertySchema),
  updateProperty,
);

router.delete("/:id", requireAuth, requirePropertyAccess, deleteProperty);

router.post("/:id/archive", requireAuth, requirePropertyAccess, archiveProperty);

router.post(
  "/:id/invite-manager",
  requireAuth,
  requirePropertyAccess,
  validate(inviteManagerSchema),
  inviteManager,
);

export default router;
