"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripe = void 0;
exports.createPaymentIntent = createPaymentIntent;
exports.createRefund = createRefund;
const stripe_1 = __importDefault(require("stripe"));
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
if (!stripeSecretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY in backend/.env");
}
exports.stripe = new stripe_1.default(stripeSecretKey);
/**
 * Creates a Stripe PaymentIntent for a lease's payment. Amount is passed in
 * dollars (e.g. 1500.00) and converted to the smallest currency unit
 * (cents) as Stripe requires. `metadata` links the intent back to our
 * internal Payment row so a future webhook (Phase 4.8) can reconcile status.
 */
async function createPaymentIntent(params) {
    const { amountDollars, currency = "usd", paymentId, leaseId } = params;
    return exports.stripe.paymentIntents.create({
        amount: Math.round(amountDollars * 100),
        currency,
        automatic_payment_methods: { enabled: true },
        metadata: {
            paymentId,
            leaseId,
        },
    });
}
/**
 * Issues a Stripe refund for a given PaymentIntent id. Used by the refund
 * endpoint (4.7.4) — only called for payments that actually went through
 * Stripe (i.e. have a stripePaymentIntentId).
 */
async function createRefund(paymentIntentId) {
    return exports.stripe.refunds.create({
        payment_intent: paymentIntentId,
    });
}
