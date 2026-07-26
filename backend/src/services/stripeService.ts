import Stripe from "stripe";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error("Missing STRIPE_SECRET_KEY in backend/.env");
}

export const stripe = new Stripe(stripeSecretKey);

/**
 * Creates a Stripe PaymentIntent for a lease's payment. Amount is passed in
 * dollars (e.g. 1500.00) and converted to the smallest currency unit
 * (cents) as Stripe requires. `metadata` links the intent back to our
 * internal Payment row so a future webhook (Phase 4.8) can reconcile status.
 */
export async function createPaymentIntent(params: {
  amountDollars: number;
  currency?: string;
  paymentId: string;
  leaseId: string;
}): Promise<Stripe.PaymentIntent> {
  const { amountDollars, currency = "usd", paymentId, leaseId } = params;

  return stripe.paymentIntents.create({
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
export async function createRefund(paymentIntentId: string): Promise<Stripe.Refund> {
  return stripe.refunds.create({
    payment_intent: paymentIntentId,
  });
}
