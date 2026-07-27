import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  createManualPayment,
  createManualPaymentSchema,
  createStripePaymentIntent,
  createStripeIntentSchema,
  listPayments,
  listLeasePayments,
  getPaymentsSummary,
  exportPaymentsCsv,
  refundPayment,
  refundPaymentSchema,
} from "../controllers/paymentController";

const router = Router();

// Mounted at "/payments" in index.ts.
router.get("/", requireAuth, listPayments);
router.get("/summary", requireAuth, getPaymentsSummary);
router.post("/:id/refund", requireAuth, validate(refundPaymentSchema), refundPayment);
router.get("/export", requireAuth, exportPaymentsCsv);

export default router;

// Sub-router mounted at "/leases/:leaseId/payments" in index.ts.
export const leasePaymentsRouter = Router({ mergeParams: true });

leasePaymentsRouter.get("/", requireAuth, listLeasePayments);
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
