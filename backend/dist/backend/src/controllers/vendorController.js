"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateVendorSchema = exports.createVendorSchema = void 0;
exports.listVendors = listVendors;
exports.createVendor = createVendor;
exports.updateVendor = updateVendor;
exports.deleteVendor = deleteVendor;
const zod_1 = require("zod");
const prisma_1 = require("../lib/prisma");
// Vendors are a lightweight private contact list scoped to the landlord
// who created them — Section 9 confirms this is not a marketplace, so
// there's no PM/tenant visibility to worry about, unlike most other
// resources in this app. Landlord-only, full stop.
async function listVendors(req, res) {
    const user = req.user;
    if (user.role !== "LANDLORD") {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const vendors = await prisma_1.prisma.vendor.findMany({
        where: { landlordId: user.id },
        orderBy: { createdAt: "desc" },
    });
    res.json({ vendors });
}
exports.createVendorSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    trade: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional(),
    notes: zod_1.z.string().optional(),
});
async function createVendor(req, res) {
    const user = req.user;
    if (user.role !== "LANDLORD") {
        return res.status(403).json({ error: "Insufficient permissions for this action" });
    }
    const data = req.body;
    const vendor = await prisma_1.prisma.vendor.create({
        data: { landlordId: user.id, ...data },
    });
    res.status(201).json({ vendor });
}
exports.updateVendorSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).optional(),
    trade: zod_1.z.string().optional(),
    phone: zod_1.z.string().optional(),
    notes: zod_1.z.string().optional(),
});
async function updateVendor(req, res) {
    const user = req.user;
    const { id } = req.params;
    const vendor = await prisma_1.prisma.vendor.findUnique({ where: { id } });
    if (!vendor || vendor.landlordId !== user.id) {
        return res.status(404).json({ error: "Vendor not found" });
    }
    const data = req.body;
    const updated = await prisma_1.prisma.vendor.update({ where: { id }, data });
    res.json({ vendor: updated });
}
async function deleteVendor(req, res) {
    const user = req.user;
    const { id } = req.params;
    const vendor = await prisma_1.prisma.vendor.findUnique({ where: { id } });
    if (!vendor || vendor.landlordId !== user.id) {
        return res.status(404).json({ error: "Vendor not found" });
    }
    await prisma_1.prisma.vendor.delete({ where: { id } });
    res.status(204).send();
}
