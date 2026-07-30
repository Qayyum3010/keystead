# Stripe Key Switching

Keystead keeps test and live Stripe keys as separate env vars rather than
one value someone swaps by hand. Nothing to toggle manually at deploy time
— it's automatic based on `NODE_ENV`/Vite's build mode.

## Backend (`backend/.env`)

| Var                      | Used when                                                                                                                                                                                                                                                                                                                                           |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `STRIPE_SECRET_KEY_TEST` | `NODE_ENV` is anything other than `production` (local dev, staging)                                                                                                                                                                                                                                                                                 |
| `STRIPE_SECRET_KEY_LIVE` | `NODE_ENV=production`                                                                                                                                                                                                                                                                                                                               |
| `STRIPE_WEBHOOK_SECRET`  | Always — **note**: Stripe issues a different webhook signing secret per webhook endpoint (test mode dashboard vs. live mode dashboard). You'll need to swap this value too when moving from a test webhook endpoint to a live one — it isn't auto-split like the two keys above, since only one webhook endpoint is normally active per deployment. |

## Frontend (`frontend/.env`)

| Var                                | Used when                                                  |
| ---------------------------------- | ---------------------------------------------------------- |
| `VITE_STRIPE_PUBLISHABLE_KEY_TEST` | Dev build (`npm run dev`, or any non-production Vite mode) |
| `VITE_STRIPE_PUBLISHABLE_KEY_LIVE` | Production build (`npm run build` with default mode)       |

## Getting the values

Stripe Dashboard → Developers → API keys — toggle "Test mode" top-right to
see test vs. live keys. Webhook secret: Developers → Webhooks → select the
endpoint → "Signing secret".

## Verifying the switch worked

Start the backend with `NODE_ENV=production` and confirm in logs (or a
temporary `console.log(stripeSecretKey.slice(0, 8))`) that it picked
`sk_live_...` not `sk_test_...`. Revert the temporary log before committing.
