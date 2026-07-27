import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { validate } from "../middleware/validate";
import {
  listNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  getNotificationPreferences,
  updateNotificationPreferences,
  updateNotificationPreferencesSchema,
} from "../controllers/notificationController";

const router = Router();

router.get("/", requireAuth, listNotifications);
router.patch("/:id/read", requireAuth, markNotificationRead);
router.patch("/read-all", requireAuth, markAllNotificationsRead);
router.get("/preferences", requireAuth, getNotificationPreferences);
router.patch(
  "/preferences",
  requireAuth,
  validate(updateNotificationPreferencesSchema),
  updateNotificationPreferences,
);

export default router;
