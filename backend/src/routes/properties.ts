import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import { inviteManager, inviteManagerSchema } from "../controllers/propertyController";

const router = Router();

router.post(
  "/:id/invite-manager",
  requireAuth,
  validate(inviteManagerSchema),
  inviteManager,
);

export default router;
