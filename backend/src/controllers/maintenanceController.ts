import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { userHasPropertyAccess } from "../services/propertyAccessService";

// ── Shared access helper ──────────────────────────────────────────────
// Tenant may act on their own ticket; landlord/PM may act if they have
// property access to the ticket's unit.
async function userHasMaintenanceAccess(
  user: { id: string; role: string },
  request: { unitId: string; tenantId: string },
): Promise<boolean> {
  if (user.role === "TENANT") {
    return user.id === request.tenantId;
  }
  const unit = await prisma.unit.findUnique({
    where: { id: request.unitId },
    select: { propertyId: true },
  });
  if (!unit) return false;
  return userHasPropertyAccess(user, unit.propertyId);
}

// Shared include shape so list/get return the same shape the frontend needs
// (unit/property for the "Unit / Property" column, tenant for the "Tenant"
// column, photo count for the badge on Maintenance Queue rows).
const maintenanceListInclude = {
  unit: {
    select: {
      id: true,
      unitNumber: true,
      property: { select: { id: true, name: true } },
    },
  },
  tenant: { select: { id: true, fullName: true } },
  assignedToUser: { select: { id: true, fullName: true } },
  _count: { select: { photos: true } },
} as const;

// ── Create (4.9.1) — POST /maintenance-requests ──────────────────────
// Tenants submit for their own active lease's unit. Landlord/PM may submit
// on a tenant's behalf (e.g. reported by phone) by supplying tenantId, but
// must have property access to the unit.

export const createMaintenanceRequestSchema = z.object({
  unitId: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
  tenantId: z.string().optional(),
});

export async function createMaintenanceRequest(req: Request, res: Response) {
  const user = req.user!;
  const data = req.body as z.infer<typeof createMaintenanceRequestSchema>;

  const unit = await prisma.unit.findUnique({ where: { id: data.unitId } });
  if (!unit) {
    return res.status(404).json({ error: "Unit not found" });
  }

  let tenantId: string;

  if (user.role === "TENANT") {
    const activeLease = await prisma.lease.findFirst({
      where: { unitId: data.unitId, tenantId: user.id, status: "ACTIVE" },
      select: { id: true },
    });
    if (!activeLease) {
      return res
        .status(403)
        .json({ error: "You do not have an active lease on this unit" });
    }
    tenantId = user.id;
  } else {
    const hasAccess = await userHasPropertyAccess(user, unit.propertyId);
    if (!hasAccess) {
      return res.status(403).json({ error: "You do not have access to this unit" });
    }
    if (!data.tenantId) {
      return res
        .status(400)
        .json({ error: "tenantId is required when submitted by landlord/PM" });
    }
    tenantId = data.tenantId;
  }

  const maintenanceRequest = await prisma.maintenanceRequest.create({
    data: {
      unitId: data.unitId,
      tenantId,
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: "OPEN",
    },
  });

  return res.status(201).json({ maintenanceRequest });
}

// ── List (4.9.1 / wired 7.20.2) — GET /maintenance-requests?propertyId=&unitId=&status= ──

export const listMaintenanceRequestsQuerySchema = z.object({
  propertyId: z.string().optional(),
  unitId: z.string().optional(),
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).optional(),
});

export async function listMaintenanceRequests(req: Request, res: Response) {
  const user = req.user!;
  const query = listMaintenanceRequestsQuerySchema.parse(req.query);

  if (user.role === "TENANT") {
    const requests = await prisma.maintenanceRequest.findMany({
      where: {
        tenantId: user.id,
        ...(query.status && { status: query.status }),
        ...(query.priority && { priority: query.priority }),
      },
      include: maintenanceListInclude,
      orderBy: { createdAt: "desc" },
    });
    return res.json({ maintenanceRequests: requests });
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

  if (query.unitId && !allowedUnitIds.includes(query.unitId)) {
    const unit = await prisma.unit.findUnique({ where: { id: query.unitId } });
    const hasAccess = unit ? await userHasPropertyAccess(user, unit.propertyId) : false;
    if (!hasAccess) {
      return res.status(403).json({ error: "You do not have access to this unit" });
    }
  }

  const requests = await prisma.maintenanceRequest.findMany({
    where: {
      unitId: query.unitId ? query.unitId : { in: allowedUnitIds },
      ...(query.status && { status: query.status }),
      ...(query.priority && { priority: query.priority }),
    },
    include: maintenanceListInclude,
    orderBy: { createdAt: "desc" },
  });

  return res.json({ maintenanceRequests: requests });
}

// ── Get single (7.21.2) — GET /maintenance-requests/:id ──────────────
// Returns the ticket plus its comment thread (with author names) and
// photos, for the Maintenance Detail page.

export async function getMaintenanceRequest(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;

  const request = await prisma.maintenanceRequest.findUnique({
    where: { id },
    include: {
      ...maintenanceListInclude,
      photos: { orderBy: { uploadedAt: "asc" } },
      comments: {
        include: { author: { select: { id: true, fullName: true, role: true } } },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!request) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  const hasAccess = await userHasMaintenanceAccess(user, request);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this ticket" });
  }

  return res.json({ maintenanceRequest: request });
}

// ── Update status (4.9.2) — PATCH /maintenance-requests/:id/status ──────
// Landlord/PM only. Sets resolvedAt automatically when moving into
// RESOLVED or CLOSED; clears it if reopened back to OPEN/IN_PROGRESS.

export const updateMaintenanceStatusSchema = z.object({
  status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
});

export async function updateMaintenanceStatus(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { status } = req.body as z.infer<typeof updateMaintenanceStatusSchema>;

  const request = await prisma.maintenanceRequest.findUnique({ where: { id } });
  if (!request) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot update ticket status" });
  }

  const hasAccess = await userHasMaintenanceAccess(user, request);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this ticket" });
  }

  const isResolving = status === "RESOLVED" || status === "CLOSED";

  const updated = await prisma.maintenanceRequest.update({
    where: { id },
    data: {
      status,
      resolvedAt: isResolving ? (request.resolvedAt ?? new Date()) : null,
    },
    include: maintenanceListInclude,
  });

  return res.json({ maintenanceRequest: updated });
}

// ── Assign (4.9.2) — POST /maintenance-requests/:id/assign ──────────────
// Landlord/PM only. assignedTo must be an existing user (typically a PM);
// the schema's FK constraint (onDelete: Restrict) will reject a bad id.

export const assignMaintenanceRequestSchema = z.object({
  assignedTo: z.string().min(1),
});

export async function assignMaintenanceRequest(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { assignedTo } = req.body as z.infer<typeof assignMaintenanceRequestSchema>;

  const request = await prisma.maintenanceRequest.findUnique({ where: { id } });
  if (!request) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  if (user.role === "TENANT") {
    return res.status(403).json({ error: "Tenants cannot assign tickets" });
  }

  const hasAccess = await userHasMaintenanceAccess(user, request);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this ticket" });
  }

  const assignee = await prisma.user.findUnique({ where: { id: assignedTo } });
  if (!assignee) {
    return res.status(404).json({ error: "Assignee user not found" });
  }

  const updated = await prisma.maintenanceRequest.update({
    where: { id },
    data: {
      assignedTo,
      status: request.status === "OPEN" ? "IN_PROGRESS" : request.status,
    },
    include: maintenanceListInclude,
  });

  return res.json({ maintenanceRequest: updated });
}

// ── Add photo (4.9.3) — POST /maintenance-requests/:id/photos ──────────
// Tenant (own ticket) or landlord/PM (with access). photoUrl is expected to
// already be an uploaded file's URL — actual file upload/storage is a
// separate concern (Phase 10 third-party integrations), not built here.

export const addMaintenancePhotoSchema = z.object({
  photoUrl: z.string().url(),
});

export async function addMaintenancePhoto(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { photoUrl } = req.body as z.infer<typeof addMaintenancePhotoSchema>;

  const request = await prisma.maintenanceRequest.findUnique({ where: { id } });
  if (!request) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  const hasAccess = await userHasMaintenanceAccess(user, request);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this ticket" });
  }

  const photo = await prisma.maintenancePhoto.create({
    data: {
      maintenanceRequestId: id,
      photoUrl,
    },
  });

  return res.status(201).json({ photo });
}

// ── Add comment (4.9.3) — POST /maintenance-requests/:id/comments ───────
// Tenant (own ticket) or landlord/PM (with access).

export const addMaintenanceCommentSchema = z.object({
  comment: z.string().min(1),
});

export async function addMaintenanceComment(req: Request, res: Response) {
  const user = req.user!;
  const { id } = req.params;
  const { comment } = req.body as z.infer<typeof addMaintenanceCommentSchema>;

  const request = await prisma.maintenanceRequest.findUnique({ where: { id } });
  if (!request) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  const hasAccess = await userHasMaintenanceAccess(user, request);
  if (!hasAccess) {
    return res.status(403).json({ error: "You do not have access to this ticket" });
  }

  const created = await prisma.maintenanceComment.create({
    data: {
      maintenanceRequestId: id,
      authorId: user.id,
      comment,
    },
    include: { author: { select: { id: true, fullName: true, role: true } } },
  });

  return res.status(201).json({ comment: created });
}
