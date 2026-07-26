"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leasePaymentsRouter = void 0;
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const requireAuth_1 = require("../middleware/requireAuth");
const paymentController_1 = require("../controllers/paymentController");
// ...
const router = (0, express_1.Router)();
// Mounted at "/payments" in index.ts.
router.get("/summary", requireAuth_1.requireAuth, paymentController_1.getPaymentsSummary);
router.post("/:id/refund", requireAuth_1.requireAuth, (0, validate_1.validate)(paymentController_1.refundPaymentSchema), paymentController_1.refundPayment);
router.get("/export", requireAuth_1.requireAuth, paymentController_1.exportPaymentsCsv);
exports.default = router;
// Sub-router mounted at "/leases/:leaseId/payments" in index.ts.
exports.leasePaymentsRouter = (0, express_1.Router)({ mergeParams: true });
exports.leasePaymentsRouter.post("/manual", requireAuth_1.requireAuth, (0, validate_1.validate)(paymentController_1.createManualPaymentSchema), paymentController_1.createManualPayment);
exports.leasePaymentsRouter.post("/stripe-intent", requireAuth_1.requireAuth, (0, validate_1.validate)(paymentController_1.createStripeIntentSchema), paymentController_1.createStripePaymentIntent);
