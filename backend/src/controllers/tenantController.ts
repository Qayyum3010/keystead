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
  }));

  res.json({ tenants });
}
