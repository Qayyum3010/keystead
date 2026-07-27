import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";
import { createPaymentIntent, createRefund } from "../services/stripeService";

// ── Shared access helper (mirrors leaseController's userHasLeaseAccess) ──
// A user may act on a lease's payments if they have property access to the
// lease's unit's property, OR if they are the tenant on the lease itself.
async function userHasLeaseAccess(
  user: { id: string; role: string },
  leaseUnitId: string,
  leaseTenantId: string,
): Promise<boolean> {
  if (user.role === "TENANT") {
    return user.id === leaseTenantId;
  }
  const unit = await prisma.unit.findUnique({
    where: { id: leaseUnitId },
    select: { propertyId: true },
  });
  if (!unit) return false;
  return userHasPropertyAccess(user, unit.propertyId);
}

// ── Manual payment (4.7.1) — POST /leases/:leaseId/payments/manual ──────
// Landlord/PM only — records an offline payment (cash/check/other) as
// already COMPLETED, updating the ledger immediately. Tenants cannot
// self-record payments this way (that would let them mark their own rent
// paid without funds actually changing hands).

export const createManualPaymentSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(["RENT", "LATE_FEE", "DEPOSIT", "OTHER"]).default("RENT"),
  method: z.enum(["CASH", "CHECK", "OTHER"]),
  dueDate: z.coerce.date().optional(),
  paidDate: z.coerce.date().optional(),
  notes: z.string().optional(),
});

export async function createManualPayment(req: Request, res: Response) {
  const user = req.user!;
  const { leaseId } = req.params;
  const data = req.body as z.infer<typeof createManualPaymentSchema>;

  const lease = await prisma.lease.findUnique({ where: { id: leaseId } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot record manual payments" });
  }

  const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  const payment = await prisma.payment.create({
    data: {
      leaseId: lease.id,
      amount: data.amount,
      type: data.type,
      method: data.method,
      status: "COMPLETED",
      dueDate: data.dueDate ?? new Date(),
      paidDate: data.paidDate ?? new Date(),
      recordedBy: user.id,
      notes: data.notes,
    },
  });

  return res.status(201).json({ payment });
}

// ── Stripe payment intent (4.7.2) — POST /leases/:leaseId/payments/stripe-intent ──
// Tenant (on their own lease) or landlord/PM (with property access) may
// create an intent. If an existing PENDING payment id is supplied, its
// amount is reused and the resulting intent id is stored back on it;
// otherwise a fresh PENDING payment row is created to represent the charge.

export const createStripeIntentSchema = z.object({
  paymentId: z.string().optional(),
  amount: z.number().positive().optional(),
});

export async function createStripePaymentIntent(req: Request, res: Response) {
  const user = req.user!;
  const { leaseId } = req.params;
  const data = req.body as z.infer<typeof createStripeIntentSchema>;

  const lease = await prisma.lease.findUnique({ where: { id: leaseId } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  let payment;

  if (data.paymentId) {
    payment = await prisma.payment.findUnique({ where: { id: data.paymentId } });
    if (!payment || payment.leaseId !== lease.id) {
      return res.status(404).json({ error: "Payment not found on this lease" });
    }
    if (payment.status !== "PENDING") {
      return res
        .status(400)
        .json({ error: "Only a PENDING payment can be paid via Stripe" });
    }
  } else {
    const amount = data.amount ?? Number(lease.rentAmount);
    payment = await prisma.payment.create({
      data: {
        leaseId: lease.id,
        amount,
        type: "RENT",
        method: "STRIPE_CARD",
        status: "PENDING",
        dueDate: new Date(),
      },
    });
  }

  try {
    const intent = await createPaymentIntent({
      amountDollars: Number(payment.amount),
      paymentId: payment.id,
      leaseId: lease.id,
    });

    await prisma.payment.update({
      where: { id: payment.id },
      data: { stripePaymentIntentId: intent.id },
    });

    return res.status(201).json({
      clientSecret: intent.client_secret,
      paymentId: payment.id,
    });
  } catch (err) {
    console.error("[createStripePaymentIntent] Stripe error:", err);
    return res.status(502).json({ error: "Failed to create Stripe payment intent" });
  }
}

// ── Payment summary (4.7.3) — GET /payments/summary?propertyId=&unitId= ──
// Aggregates collected (COMPLETED), overdue (PENDING + past due date), and
// expected (all non-REFUNDED) totals, scoped to the requesting user's
// accessible leases (tenant: own lease only; landlord/PM: owned/assigned
// properties, optionally narrowed by propertyId/unitId query params).

export const paymentsSummaryQuerySchema = z.object({
  propertyId: z.string().optional(),
  unitId: z.string().optional(),
});

// Shared by getPaymentsSummary and exportPaymentsCsv — resolves the list of
// lease ids the requesting user is allowed to see, optionally narrowed by
// propertyId/unitId. Pulled out so both endpoints scope identically rather
// than risking the CSV export accidentally leaking rows the summary hides.
async function resolveAccessibleLeaseIds(
  user: { id: string; role: string },
  query: { propertyId?: string; unitId?: string },
): Promise<{ leaseIds: string[]; error?: { status: number; message: string } }> {
  if (user.role === "TENANT") {
    const leases = await prisma.lease.findMany({
      where: { tenantId: user.id },
      select: { id: true },
    });
    return { leaseIds: leases.map((l) => l.id) };
  }

  const units = await prisma.unit.findMany({
    where: query.propertyId ? { propertyId: query.propertyId } : {},
    select: { id: true, propertyId: true },
  });

  const allowedUnitIds: string[] = [];
  for (const unit of units) {
    if (await userHasPropertyAccess(user, unit.propertyId)) {
      allowedUnitIds.push(unit.id);
    }
  }

  const leases = await prisma.lease.findMany({
    where: {
      unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
    },
    select: { id: true, unitId: true },
  });

  if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
    const unit = await prisma.unit.findUnique({ where: { id: query.unitId } });
    const hasAccess = unit ? await userHasPropertyAccess(user, unit.propertyId) : false;
    if (!hasAccess) {
      return {
        leaseIds: [],
        error: { status: 403, message: "You do not have access to this unit" },
      };
    }
  }

  return { leaseIds: leases.map((l) => l.id) };
}

// ── List, single lease (7.17.2) — GET /leases/:leaseId/payments ─────────
// Same access rule as every other lease-scoped payment action
// (userHasLeaseAccess): tenant on their own lease, or landlord/PM with
// property access. Newest due date first, matching the ledger's design.

export async function listLeasePayments(req: Request, res: Response) {
  const user = req.user!;
  const { leaseId } = req.params;

  const lease = await prisma.lease.findUnique({ where: { id: leaseId } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found" });
  }

  const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  const payments = await prisma.payment.findMany({
    where: { leaseId },
    orderBy: { dueDate: "desc" },
  });

  return res.json({ payments });
}

// ── List, portfolio-wide (7.19.2) — GET /payments?propertyId=&unitId=&status= ──
// Same access scoping as getPaymentsSummary/exportPaymentsCsv
// (resolveAccessibleLeaseIds) — this is the paginated/filterable read-side
// counterpart the Payments Overview screen's transaction table needs;
// summary/export alone don't cover "show me page 2 of overdue payments".

export const listPaymentsQuerySchema = z.object({
  propertyId: z.string().optional(),
  unitId: z.string().optional(),
  status: z.enum(["PENDING", "COMPLETED", "FAILED", "REFUNDED"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export async function listPayments(req: Request, res: Response) {
  const user = req.user!;
  const query = listPaymentsQuerySchema.parse(req.query);

  const { leaseIds, error } = await resolveAccessibleLeaseIds(user, query);
  if (error) {
    return res.status(error.status).json({ error: error.message });
  }

  // "Overdue" isn't a stored status — it's PENDING + past due date. Filter
  // for it in-memory after the DB query rather than trying to express it as
  // a Prisma where-clause status, to keep the enum-based `status` param
  // matching the real Payment.status column for the other three values.
  const where =
    query.status === "PENDING"
      ? { leaseId: { in: leaseIds }, status: "PENDING" as const }
      : { leaseId: { in: leaseIds }, ...(query.status && { status: query.status }) };

  const [total, payments] = await Promise.all([
    prisma.payment.count({ where }),
    prisma.payment.findMany({
      where,
      orderBy: { dueDate: "desc" },
      skip: (query.page - 1) * query.pageSize,
      take: query.pageSize,
      include: {
        lease: {
          select: {
            tenant: { select: { fullName: true } },
            unit: {
              select: { unitNumber: true, property: { select: { name: true } } },
            },
          },
        },
      },
    }),
  ]);

  return res.json({
    payments,
    total,
    page: query.page,
    pageSize: query.pageSize,
  });
}

export async function getPaymentsSummary(req: Request, res: Response) {
  const user = req.user!;
  const query = paymentsSummaryQuerySchema.parse(req.query);

  const { leaseIds, error } = await resolveAccessibleLeaseIds(user, query);
  if (error) {
    return res.status(error.status).json({ error: error.message });
  }

  const payments = await prisma.payment.findMany({
    where: { leaseId: { in: leaseIds } },
  });

  const now = new Date();
  let collected = 0;
  let overdue = 0;
  let expected = 0;

  for (const payment of payments) {
    const amount = Number(payment.amount);
    if (payment.status === "REFUNDED") continue;

    expected += amount;

    if (payment.status === "COMPLETED") {
      collected += amount;
    } else if (payment.status === "PENDING" && payment.dueDate < now) {
      overdue += amount;
    }
  }

  return res.json({
    collected: Math.round(collected * 100) / 100,
    overdue: Math.round(overdue * 100) / 100,
    expected: Math.round(expected * 100) / 100,
    leaseCount: leaseIds.length,
    paymentCount: payments.length,
  });
}

// ── CSV export (4.15.1) — GET /payments/export?propertyId=&unitId= ──────
// Portfolio-wide payments ledger as a downloadable CSV. Same access scoping
// as getPaymentsSummary (tenant: own leases only; landlord/PM: owned/assigned
// properties, optionally narrowed by propertyId/unitId). One row per
// payment, newest first. Values that could contain a comma, quote, or
// newline (tenant name, notes) are CSV-quoted/escaped.

export const exportPaymentsCsvQuerySchema = z.object({
  propertyId: z.string().optional(),
  unitId: z.string().optional(),
});

function csvEscape(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function exportPaymentsCsv(req: Request, res: Response) {
  const user = req.user!;
  const query = exportPaymentsCsvQuerySchema.parse(req.query);

  const { leaseIds, error } = await resolveAccessibleLeaseIds(user, query);
  if (error) {
    return res.status(error.status).json({ error: error.message });
  }

  const payments = await prisma.payment.findMany({
    where: { leaseId: { in: leaseIds } },
    orderBy: { dueDate: "desc" },
    include: {
      lease: {
        select: {
          tenant: { select: { fullName: true, email: true } },
          unit: {
            select: {
              unitNumber: true,
              property: { select: { name: true } },
            },
          },
        },
      },
      recordedByUser: { select: { fullName: true } },
    },
  });

  const header = [
    "Payment ID",
    "Property",
    "Unit",
    "Tenant Name",
    "Tenant Email",
    "Type",
    "Method",
    "Status",
    "Amount",
    "Due Date",
    "Paid Date",
    "Recorded By",
    "Notes",
  ];

  const rows = payments.map((p) =>
    [
      p.id,
      p.lease.unit.property.name,
      p.lease.unit.unitNumber,
      p.lease.tenant.fullName,
      p.lease.tenant.email,
      p.type,
      p.method,
      p.status,
      Number(p.amount).toFixed(2),
      p.dueDate.toISOString().split("T")[0],
      p.paidDate ? p.paidDate.toISOString().split("T")[0] : "",
      p.recordedByUser?.fullName ?? "",
      p.notes ?? "",
    ]
      .map(csvEscape)
      .join(","),
  );

  const csv = [header.map(csvEscape).join(","), ...rows].join("\r\n");

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="payments-export-${new Date().toISOString().split("T")[0]}.csv"`,
  );
  res.status(200).send(csv);
}

// ── Refund (4.7.4) — POST /payments/:id/refund ──────────────────────────
// Landlord/PM only. Stripe-paid payments get a real Stripe refund issued
// against the stored PaymentIntent id; cash/check/other payments are
// marked REFUNDED directly (there's no external gateway to reverse) with
// a note recording who processed it and when.

export const refundPaymentSchema = z.object({
  reason: z.string().optional(),
});

export async function refundPayment(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const data = req.body as z.infer<typeof refundPaymentSchema>;

  const payment = await prisma.payment.findUnique({ where: { id } });
  if (!payment) {
    return res.status(404).json({ error: "Payment not found" });
  }

  const lease = await prisma.lease.findUnique({ where: { id: payment.leaseId } });
  if (!lease) {
    return res.status(404).json({ error: "Lease not found for this payment" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot issue refunds" });
  }

  const hasAccess = await userHasLeaseAccess(user, lease.unitId, lease.tenantId);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this lease" });
  }

  if (payment.status !== "COMPLETED") {
    return res.status(400).json({ error: "Only a COMPLETED payment can be refunded" });
  }

  const isStripePayment =
    (payment.method === "STRIPE_CARD" || payment.method === "STRIPE_ACH") &&
    !!payment.stripePaymentIntentId;

  if (isStripePayment) {
    try {
      await createRefund(payment.stripePaymentIntentId!);
    } catch (err) {
      console.error("[refundPayment] Stripe refund error:", err);
      return res.status(502).json({ error: "Failed to issue Stripe refund" });
    }
  }

  const refundNote = `Refunded by ${user.id} (${user.role})${data.reason ? `: ${data.reason}` : ""}`;

  const updated = await prisma.payment.update({
    where: { id },
    data: {
      status: "REFUNDED",
      notes: payment.notes ? `${payment.notes} | ${refundNote}` : refundNote,
    },
  });

  return res.json({ payment: updated });
}
