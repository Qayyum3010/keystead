import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export async function listTenants(req: Request, res: Response) {
  const user = req.user!;
  const { search, propertyId } = req.query as { search?: string; propertyId?: string };

  let propertyIds: string[];

  if (user.role === "LANDLORD") {
    const properties = await prisma.property.findMany({
      where: { landlordId: user.id, ...(propertyId ? { id: propertyId } : {}) },
      select: { id: true },
    });
    propertyIds = properties.map((p) => p.id);
  } else if (user.role === "PROPERTY_MANAGER") {
    const assignments = await prisma.propertyManager.findMany({
      where: { userId: user.id, status: "ACTIVE", ...(propertyId ? { propertyId } : {}) },
      select: { propertyId: true },
    });
    propertyIds = assignments.map((a) => a.propertyId);
  } else {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  if (propertyIds.length === 0) {
    return res.json({ tenants: [] });
  }

  const leases = await prisma.lease.findMany({
    where: {
      unit: { propertyId: { in: propertyIds } },
      status: "ACTIVE",
      ...(search
        ? { tenant: { fullName: { contains: search, mode: "insensitive" } } }
        : {}),
    },
    select: {
      id: true,
      rentAmount: true,
      endDate: true,
      tenant: { select: { id: true, fullName: true, email: true, phone: true } },
      unit: {
        select: {
          id: true,
          unitNumber: true,
          property: { select: { id: true, name: true } },
        },
      },
      // Balance = sum of this lease's PENDING payments (7.22.2 — Tenant
      // Directory's balance column).
      payments: {
        where: { status: "PENDING" },
        select: { amount: true },
      },
    },
    orderBy: { tenant: { fullName: "asc" } },
  });

  const tenants = leases.map((l) => ({
    tenantId: l.tenant.id,
    fullName: l.tenant.fullName,
    email: l.tenant.email,
    phone: l.tenant.phone,
    leaseId: l.id,
    rentAmount: l.rentAmount,
    leaseEndDate: l.endDate,
    unit: l.unit,
    balance: l.payments.reduce((sum, p) => sum + Number(p.amount), 0),
  }));

  res.json({ tenants });
}

// ── Get single (7.23.2) — GET /tenants/:id ────────────────────────────
// Returns the tenant's profile plus their active lease, payment history,
// and maintenance history, scoped to properties the caller has access to.

export async function getTenantDetail(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Insufficient permissions for this action" });
  }

  let propertyIds: string[];
  if (user.role === "LANDLORD") {
    const properties = await prisma.property.findMany({
      where: { landlordId: user.id },
      select: { id: true },
    });
    propertyIds = properties.map((p) => p.id);
  } else {
    const assignments = await prisma.propertyManager.findMany({
      where: { userId: user.id, status: "ACTIVE" },
      select: { propertyId: true },
    });
    propertyIds = assignments.map((a) => a.propertyId);
  }

  const lease = await prisma.lease.findFirst({
    where: {
      tenantId: id,
      status: "ACTIVE",
      unit: { propertyId: { in: propertyIds } },
    },
    include: {
      tenant: { select: { id: true, fullName: true, email: true, phone: true } },
      unit: {
        select: {
          id: true,
          unitNumber: true,
          property: { select: { id: true, name: true } },
        },
      },
      payments: { orderBy: { dueDate: "desc" } },
    },
  });

  if (!lease) {
    return res.status(404).json({ error: "Tenant not found or not accessible" });
  }

  const maintenanceRequests = await prisma.maintenanceRequest.findMany({
    where: { tenantId: id, unitId: lease.unitId },
    orderBy: { createdAt: "desc" },
  });

  return res.json({
    tenant: lease.tenant,
    lease: {
      id: lease.id,
      startDate: lease.startDate,
      endDate: lease.endDate,
      rentAmount: lease.rentAmount,
      status: lease.status,
      unit: lease.unit,
    },
    payments: lease.payments,
    maintenanceRequests,
  });
}