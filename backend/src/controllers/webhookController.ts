import type { Request, Response } from "express";
import type Stripe from "stripe";
import { stripe } from "../services/stripeService";
import { prisma } from "../lib/prisma";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

if (!webhookSecret) {
  throw new Error("Missing STRIPE_WEBHOOK_SECRET in backend/.env");
}

/**
 * POST /webhooks/stripe — req.body must be the raw Buffer (see index.ts,
 * this route is mounted with express.raw() rather than express.json()).
 * Verifies the Stripe-Signature header, then reconciles the matching
 * Payment row (found via stripePaymentIntentId) against the event type.
 */
export async function handleStripeWebhook(req: Request, res: Response) {
  const signature = req.headers["stripe-signature"];

  if (!signature || typeof signature !== "string") {
    return res.status(400).json({ error: "Missing Stripe-Signature header" });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body as Buffer, signature, webhookSecret!);
  } catch (err) {
    console.error("[stripeWebhook] Signature verification failed:", err);
    return res.status(400).json({ error: "Invalid Stripe webhook signature" });
  }

  try {
    switch (event.type) {
      case "payment_intent.succeeded": {
        const intent = event.data.object as Stripe.PaymentIntent;
        await prisma.payment.updateMany({
          where: { stripePaymentIntentId: intent.id },
          data: { status: "COMPLETED", paidDate: new Date() },
        });
        break;
      }
      case "payment_intent.payment_failed": {
        const intent = event.data.object as Stripe.PaymentIntent;
        await prisma.payment.updateMany({
          where: { stripePaymentIntentId: intent.id },
          data: { status: "FAILED" },
        });
        break;
      }
      default:
        // Other event types are ignored for now — not an error.
        console.log(`[stripeWebhook] Unhandled event type: ${event.type}`);
    }

    return res.json({ received: true });
  } catch (err) {
    console.error("[stripeWebhook] Error processing event:", err);
    // Return 200 anyway per Stripe's guidance would hide real bugs during
    // dev, so surface a 500 here — Stripe will retry the event.
    return res.status(500).json({ error: "Failed to process webhook event" });
  }
}
