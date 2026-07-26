import { Router } from "express";
import { handleStripeWebhook } from "../controllers/webhookController";

const router = Router();

// NOTE: raw-body parsing middleware is applied where this router is
// mounted in index.ts (must run BEFORE express.json() for this path).
router.post("/stripe", handleStripeWebhook);

export default router;
