-- Ensure pgcrypto extension is available for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Add DB-level UUID defaults so direct PostgREST/Supabase inserts
-- (bypassing Prisma) still get a valid id, not just Prisma-side inserts.
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "properties" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "property_managers" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "units" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "leases" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "lease_signatures" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "payments" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "expenses" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "maintenance_requests" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "maintenance_photos" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "maintenance_comments" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "notifications" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "unit_listings" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "listing_photos" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "listing_leads" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "rental_applications" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "vendors" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;
ALTER TABLE "messages" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::text;