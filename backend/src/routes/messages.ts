// backend/src/routes/messages.ts
import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  listMessages,
  createMessage,
  createMessageSchema,
  markMessageRead,
} from "../controllers/messageController";

const router = Router();

// Mounted at "/messages" in index.ts.
router.patch("/:id/read", requireAuth, markMessageRead);

export default router;

// Sub-router mounted at "/leases/:leaseId/messages" in index.ts.
export const leaseMessagesRouter = Router({ mergeParams: true });

leaseMessagesRouter.get("/", requireAuth, listMessages);
leaseMessagesRouter.post("/", requireAuth, validate(createMessageSchema), createMessage);
