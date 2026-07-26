# RLS Isolation Test Notes

## Test setup

- Two tenant accounts from seed data: tenant1@keystead.test, tenant2@keystead.test
- Two landlord accounts: landlord@keystead.test (seeded, owns 2 properties),
  landlord2@keystead.test (created via /auth/signup, owns 0 properties)

## Tables tested

### leases (SELECT) — tenant isolation

- tenant1 querying tenant2's lease directly by ID → 0 rows (pass)
- tenant1 querying /leases with no filter → exactly 1 row, own lease (pass)

### payments (SELECT) — tenant isolation

- tenant1 querying /payments with no filter → exactly 1 row, own payment only (pass)

### maintenance_requests (SELECT + INSERT) — tenant isolation

- tenant1 created a maintenance request under own tenant_id → succeeded (pass)
- tenant2 querying /maintenance_requests → 0 rows, tenant1's request not visible (pass)
- tenant2 attempted INSERT with tenant_id forged to tenant1's id → rejected with
  42501 "new row violates row-level security policy" (pass)

### properties (SELECT) — landlord isolation

- landlord1 querying /properties → exactly 2 rows, own properties only (pass)
- landlord2 (0 properties) querying /properties → 0 rows (pass)
- landlord2 targeting landlord1's property directly by ID → 0 rows (pass)

### units (SELECT) — landlord isolation, join-based policy

- landlord2 querying /units → 0 rows, landlord1's units correctly hidden via the
  properties join in the policy (pass)

## Known gotchas hit during testing

- Access tokens expire in ~1hr — always mint a fresh token immediately before testing;
  stale tokens produce misleading "empty result"/401 behavior that looks like isolation
  working when it's actually just an auth failure. Always sanity-check the token itself
  isn't empty/expired before interpreting a 0-row or error result as an RLS pass.
- Prisma's `@default(uuid())` is Prisma-side only, not a DB-level default — direct
  PostgREST inserts (bypassing Prisma) failed with a NOT NULL violation on `id` until
  `gen_random_uuid()` was added as a real Postgres column default across all tables
  (see prisma/add_id_defaults.sql).
- RLS policies referencing `auth.*` cannot be run via `prisma migrate dev` (shadow DB
  has no `auth` schema) — must use `npx prisma db execute --file <path>` instead, and
  must be manually reapplied after any `prisma migrate reset`.
- Supabase Auth's `email_confirm: false` (used in /auth/signup) blocks login entirely —
  had to flip to `true` for now to unblock testing. Real email-verification-gated login
  flow is still a TODO for a later Phase 3 subtask; this is a placeholder, not final.

Date tested: 2026-07-26
Tested by: Abdulqayyum

RESULT: All tested isolation policies (tenant: leases/payments/maintenance_requests;
landlord: properties/units) pass. 2.13.1 COMPLETE.
