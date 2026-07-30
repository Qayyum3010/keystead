import { Resend } from "resend";

// Lazy-initialized rather than thrown-on-import (unlike stripeService.ts's
// pattern) — a missing RESEND_API_KEY shouldn't crash the whole backend on
// startup, since email sending is a fire-and-forget side effect elsewhere
// (same tolerance already applied to generateAndStoreLeaseDocument and
// createNotification), not a request-path dependency like Stripe/webhooks.
let resendClient: Resend | null = null;

function getResendClient(): Resend {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("Missing RESEND_API_KEY in backend/.env");
    }
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

/**
 * Sends a single transactional email via Resend. Callers should wrap this
 * in try/catch (or let it fail silently, matching createNotification's
 * pattern) rather than let an email failure block the calling action —
 * e.g. a payment succeeding shouldn't roll back or 500 just because a
 * receipt email bounced.
 */
export async function sendEmail({ to, subject, html }: SendEmailParams) {
  const from = process.env.RESEND_FROM_EMAIL;
  if (!from) {
    throw new Error("Missing RESEND_FROM_EMAIL in backend/.env");
  }

  const client = getResendClient();
  const { data, error } = await client.emails.send({ from, to, subject, html });

  if (error) {
    throw new Error(`Resend send failed: ${error.message}`);
  }

  return data;
}
