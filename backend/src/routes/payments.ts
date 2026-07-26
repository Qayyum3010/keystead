import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  createManualPayment,
  createManualPaymentSchema,
  createStripePaymentIntent,
  createStripeIntentSchema,
  getPaymentsSummary,
} from "../controllers/paymentController";

const router = Router();

// Mounted at "/payments" in index.ts — handles /payments/summary.
router.get("/summary", requireAuth, getPaymentsSummary);

export default router;

// Sub-router mounted at "/leases/:leaseId/payments" in index.ts.
export const leasePaymentsRouter = Router({ mergeParams: true });

leasePaymentsRouter.post(
  "/manual",
  requireAuth,
  validate(createManualPaymentSchema),
  createManualPayment,
);
leasePaymentsRouter.post(
  "/stripe-intent",
  requireAuth,
  validate(createStripeIntentSchema),
  createStripePaymentIntent,
);
