-- Enable Row-Level Security on every table.
-- Policies (landlord/tenant isolation) are added in 2.12.2 / 2.12.3 below —
-- until those run, RLS-enabled tables with no policies deny ALL access
-- except to the service role (which bypasses RLS entirely). This is expected
-- and safe: the backend currently talks to Supabase via the service role key,
-- so the app keeps working while RLS is being built out incrementally.

ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "properties" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "property_managers" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "units" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "leases" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "lease_signatures" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "payments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "expenses" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "maintenance_requests" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "maintenance_photos" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "maintenance_comments" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "notifications" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "unit_listings" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "listing_photos" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "listing_leads" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "rental_applications" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "vendors" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "messages" ENABLE ROW LEVEL SECURITY;



-- Landlord isolation: landlords can only see their own properties,
-- and (via property ownership) their own units and leases.

CREATE POLICY "landlord_select_own_properties" ON "properties"
  FOR SELECT
  USING (landlord_id = auth.uid()::text);

CREATE POLICY "landlord_modify_own_properties" ON "properties"
  FOR ALL
  USING (landlord_id = auth.uid()::text)
  WITH CHECK (landlord_id = auth.uid()::text);

CREATE POLICY "landlord_select_own_units" ON "units"
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM "properties" p
      WHERE p.id = units.property_id AND p.landlord_id = auth.uid()::text
    )
  );

CREATE POLICY "landlord_select_own_leases" ON "leases"
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM "units" u
      JOIN "properties" p ON p.id = u.property_id
      WHERE u.id = leases.unit_id AND p.landlord_id = auth.uid()::text
    )
  );



-- Tenant isolation: tenants can only see their own lease, payments,
-- and maintenance requests.

CREATE POLICY "tenant_select_own_leases" ON "leases"
  FOR SELECT
  USING (tenant_id = auth.uid()::text);

CREATE POLICY "tenant_select_own_payments" ON "payments"
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM "leases" l
      WHERE l.id = payments.lease_id AND l.tenant_id = auth.uid()::text
    )
  );

CREATE POLICY "tenant_select_own_maintenance" ON "maintenance_requests"
  FOR SELECT
  USING (tenant_id = auth.uid()::text);

CREATE POLICY "tenant_insert_own_maintenance" ON "maintenance_requests"
  FOR INSERT
  WITH CHECK (tenant_id = auth.uid()::text);


-- Grant schema usage and base table access to Supabase's built-in roles.
-- Required because tables were created via Prisma migrations, not Supabase's
-- own tooling, so these roles never got their normal automatic grants.
-- RLS policies (already applied) then narrow this access per-row.

GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;

-- Ensure this applies to any future tables created via migrations too
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT ON TABLES TO anon;