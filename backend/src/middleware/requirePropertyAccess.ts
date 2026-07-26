import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma";

export async function requirePropertyAccess(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const user = req.user;
  if (!user) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const propertyId = req.params.propertyId ?? req.params.id;
  if (!propertyId) {
    res.status(400).json({ error: "Missing propertyId param" });
    return;
  }

  try {
    const property = await prisma.property.findUnique({
      where: { id: propertyId },
      select: { id: true, landlordId: true },
    });

    if (!property) {
      res.status(404).json({ error: "Property not found" });
      return;
    }

    if (user.role === "landlord") {
      if (property.landlordId !== user.id) {
        res.status(403).json({ error: "You do not have access to this property" });
        return;
      }
      next();
      return;
    }

    if (user.role === "property_manager") {
      const assignment = await prisma.propertyManager.findFirst({
        where: {
          userId: user.id,
          propertyId: property.id,
          status: "ACTIVE",
        },
        select: { id: true },
      });

      if (!assignment) {
        res.status(403).json({ error: "You do not have access to this property" });
        return;
      }
      next();
      return;
    }

    res.status(403).json({ error: "Insufficient permissions for this action" });
  } catch (err) {
    console.error("requirePropertyAccess error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}
