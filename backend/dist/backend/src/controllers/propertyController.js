"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updatePropertySchema = exports.createPropertySchema = exports.inviteManagerSchema = void 0;
exports.inviteManager = inviteManager;
exports.listProperties = listProperties;
exports.createProperty = createProperty;
exports.updateProperty = updateProperty;
exports.deleteProperty = deleteProperty;
exports.archiveProperty = archiveProperty;
const zod_1 = require("zod");
const crypto_1 = require("crypto");
const supabase_1 = require("../lib/supabase");
const prisma_1 = require("../lib/prisma");
// ── Schemas ──────────────────────────────────────────────
exports.inviteManagerSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
});
exports.createPropertySchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    addressLine1: zod_1.z.string().min(1),
    addressLine2: zod_1.z.string().optional(),
    city: zod_1.z.string().min(1),
    state: zod_1.z.string().min(1),
    postalCode: zod_1.z.string().min(1),
    country: zod_1.z.string().optional(),
    currency: zod_1.z.string().optional(),
});
exports.updatePropertySchema = exports.createPropertySchema.partial();
// ── Invite manager (existing, unchanged) ────────────────
async function inviteManager(req, res) {
    const { id: propertyId } = req.params;
    const { email } = req.body;
    const inviterId = req.user.id;
    const property = await prisma_1.prisma.property.findUnique({ where: { id: propertyId } });
    if (!property || property.landlordId !== inviterId) {
        return res
            .status(403)
            .json({ error: "Not authorized to invite managers for this property" });
    }
    let invitedUser = await prisma_1.prisma.user.findUnique({ where: { email } });
    if (!invitedUser) {
        const tempPassword = (0, crypto_1.randomUUID)();
        const { data: authData, error: authError } = await supabase_1.supabaseAdmin.auth.admin.createUser({
            email,
            password: tempPassword,
            email_confirm: false,
        });
        if (authError || !authData.user) {
            return res
                .status(400)
                .json({ error: authError?.message ?? "Failed to create invited user" });
        }
        invitedUser = await prisma_1.prisma.user.create({
            data: {
                id: authData.user.id,
                email,
                passwordHash: "managed-by-supabase-auth",
                fullName: email.split("@")[0],
                role: "PROPERTY_MANAGER",
                emailVerified: false,
            },
        });
    }
    const existingAssignment = await prisma_1.prisma.propertyManager.findUnique({
        where: { userId_propertyId: { userId: invitedUser.id, propertyId } },
    });
    if (existingAssignment) {
        return res
            .status(409)
            .json({ error: "This user is already invited or assigned to this property" });
    }
    const assignment = await prisma_1.prisma.propertyManager.create({
        data: {
            userId: invitedUser.id,
            propertyId,
            invitedBy: inviterId,
            status: "PENDING",
        },
    });
    console.log(`[INVITE STUB] Property manager invite for ${email} on property ${propertyId}`);
    return res.status(201).json({ assignment });
}
// ── List (4.1.1) ─────────────────────────────────────────
async function listProperties(req, res) {
    const user = req.user;
    if (user.role === "LANDLORD") {
        const properties = await prisma_1.prisma.property.findMany({
            where: { landlordId: user.id },
            orderBy: { createdAt: "desc" },
        });
        return res.json({ properties });
    }
    if (user.role === "PROPERTY_MANAGER") {
        const properties = await prisma_1.prisma.property.findMany({
            where: {
                propertyManagers: {
                    some: { userId: user.id, status: "ACTIVE" },
                },
            },
            orderBy: { createdAt: "desc" },
        });
        return res.json({ properties });
    }
    return res.status(403).json({ error: "Insufficient permissions for this action" });
}
// ── Create (4.1.1) ───────────────────────────────────────
async function createProperty(req, res) {
    const user = req.user;
    const data = req.body;
    const property = await prisma_1.prisma.property.create({
        data: {
            landlordId: user.id,
            name: data.name,
            addressLine1: data.addressLine1,
            addressLine2: data.addressLine2,
            city: data.city,
            state: data.state,
            postalCode: data.postalCode,
            country: data.country ?? "US",
            currency: data.currency ?? "USD",
        },
    });
    return res.status(201).json({ property });
}
// ── Update (4.1.2) ───────────────────────────────────────
async function updateProperty(req, res) {
    const { id: propertyId } = req.params;
    const data = req.body;
    const property = await prisma_1.prisma.property.update({
        where: { id: propertyId },
        data,
    });
    return res.json({ property });
}
// ── Delete (4.1.2) — blocked if active leases ───────────
async function deleteProperty(req, res) {
    const { id: propertyId } = req.params;
    const activeLeaseCount = await prisma_1.prisma.lease.count({
        where: {
            status: "ACTIVE",
            unit: { propertyId },
        },
    });
    if (activeLeaseCount > 0) {
        return res.status(400).json({
            error: "Cannot delete a property with active leases. Terminate leases first.",
        });
    }
    await prisma_1.prisma.property.delete({ where: { id: propertyId } });
    return res.status(204).send();
}
// ── Archive (4.1.3) ──────────────────────────────────────
async function archiveProperty(req, res) {
    const { id: propertyId } = req.params;
    const property = await prisma_1.prisma.property.update({
        where: { id: propertyId },
        data: { isArchived: true },
    });
    return res.json({ property });
}
