# End-to-End Smoke Test

Run this manually before any deploy to staging/production. Log the result
(date, pass/fail, notes) at the bottom each time it's run.

## Flow

1. **Signup** — create a new landlord account via `/signup`. Verify the
   verify-email screen appears and a confirmation email arrives (Supabase
   Auth email, not one of the Resend templates below).
2. **Onboarding** — complete onboarding, verify redirect to
   `/dashboard/landlord` with an empty-state (no properties yet).
3. **Create property/unit/lease** — add a property via `/properties/new`
   (include a photo — exercises 9.5.1), add a unit, create a lease for a
   new tenant via `/leases/new`.
4. **Tenant accepts invite** — using the tenant's invite link/email, sign
   up as that tenant, verify they land on `/portal` with the lease visible.
5. **Tenant pays rent** — from `/portal/payments`, complete a Stripe
   test-mode payment (card `4242 4242 4242 4242`). Verify the payment
   shows `COMPLETED` on both the tenant and landlord side without a
   manual refresh.
6. **Tenant submits maintenance ticket** — from `/portal/maintenance`,
   submit a request with 1–2 photos.
7. **Landlord resolves ticket** — from `/maintenance`, assign the ticket,
   change status to `IN_PROGRESS` then `RESOLVED`, add a comment at each
   step. Verify the tenant sees status changes on their side.

## Pass criteria

Every step above completes without a console error, a failed network
request, or a UI state that requires a manual page refresh to reflect
reality.

## Run log

| Date                     | Result | Notes |
| ------------------------ | ------ | ----- |
| _(fill in on first run)_ |        |       |
