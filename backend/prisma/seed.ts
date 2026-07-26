import { PrismaClient } from "../src/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

async function createAuthUser(email: string, password: string) {
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error || !data.user) {
    throw new Error(`Failed to create auth user ${email}: ${error?.message}`);
  }
  return data.user.id;
}

async function main() {
  const password = "password123";

  const landlordAuthId = await createAuthUser("landlord@keystead.test", password);
  const landlord = await prisma.user.create({
    data: {
      id: landlordAuthId,
      email: "landlord@keystead.test",
      passwordHash: "managed-by-supabase-auth",
      fullName: "Lena Landlord",
      role: "LANDLORD",
      emailVerified: true,
    },
  });

  const tenants = await Promise.all(
    [1, 2, 3].map(async (i) => {
      const email = `tenant${i}@keystead.test`;
      const authId = await createAuthUser(email, password);
      return prisma.user.create({
        data: {
          id: authId,
          email,
          passwordHash: "managed-by-supabase-auth",
          fullName: `Tenant ${i}`,
          role: "TENANT",
          emailVerified: true,
        },
      });
    }),
  );

  // ...rest of the script (properties, units, leases, payments) stays exactly the same

  const property1 = await prisma.property.create({
    data: {
      landlordId: landlord.id,
      name: "Maple Court",
      addressLine1: "123 Maple St",
      city: "Austin",
      state: "TX",
      postalCode: "78701",
    },
  });

  const property2 = await prisma.property.create({
    data: {
      landlordId: landlord.id,
      name: "Oak Ridge Apartments",
      addressLine1: "456 Oak Ave",
      city: "Austin",
      state: "TX",
      postalCode: "78702",
    },
  });

  const units = await Promise.all([
    prisma.unit.create({
      data: {
        propertyId: property1.id,
        unitNumber: "1A",
        bedrooms: 2,
        bathrooms: 1,
        baseRent: 1500,
        status: "OCCUPIED",
      },
    }),
    prisma.unit.create({
      data: {
        propertyId: property1.id,
        unitNumber: "1B",
        bedrooms: 1,
        bathrooms: 1,
        baseRent: 1200,
        status: "OCCUPIED",
      },
    }),
    prisma.unit.create({
      data: {
        propertyId: property1.id,
        unitNumber: "2A",
        bedrooms: 3,
        bathrooms: 2,
        baseRent: 2100,
        status: "VACANT",
      },
    }),
    prisma.unit.create({
      data: {
        propertyId: property2.id,
        unitNumber: "101",
        bedrooms: 1,
        bathrooms: 1,
        baseRent: 1100,
        status: "OCCUPIED",
      },
    }),
    prisma.unit.create({
      data: {
        propertyId: property2.id,
        unitNumber: "102",
        bedrooms: 2,
        bathrooms: 1,
        baseRent: 1600,
        status: "VACANT",
      },
    }),
  ]);

  const leaseData: {
    unit: (typeof units)[number];
    tenant: (typeof tenants)[number];
    rent: number;
  }[] = [
    { unit: units[0], tenant: tenants[0], rent: 1500 },
    { unit: units[1], tenant: tenants[1], rent: 1200 },
    { unit: units[3], tenant: tenants[2], rent: 1100 },
  ];

  const leases = await Promise.all(
    leaseData.map(({ unit, tenant, rent }) =>
      prisma.lease.create({
        data: {
          unitId: unit.id,
          tenantId: tenant.id,
          startDate: new Date("2026-01-01"),
          endDate: new Date("2026-12-31"),
          rentAmount: rent,
          rentDueDay: 1,
          status: "ACTIVE",
        },
      }),
    ),
  );

  await Promise.all(
    leases.map((lease: (typeof leases)[number]) =>
      prisma.payment.create({
        data: {
          leaseId: lease.id,
          amount: lease.rentAmount,
          type: "RENT",
          method: "CASH",
          status: "COMPLETED",
          dueDate: new Date("2026-07-01"),
          paidDate: new Date("2026-07-01"),
          recordedBy: landlord.id,
        },
      }),
    ),
  );

  console.log("Seed complete:", {
    landlord: landlord.email,
    properties: 2,
    units: units.length,
    tenants: tenants.length,
    leases: leases.length,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
