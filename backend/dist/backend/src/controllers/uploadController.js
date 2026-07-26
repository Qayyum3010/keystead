"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSignedUploadUrlSchema = void 0;
exports.requestSignedUploadUrl = requestSignedUploadUrl;
const zod_1 = require("zod");
const storageService_1 = require("../services/storageService");
// Whitelisted buckets only — never let the caller name an arbitrary bucket.
const ALLOWED_BUCKETS = ["maintenance-photos", "lease-documents", "signatures"];
exports.createSignedUploadUrlSchema = zod_1.z.object({
    bucket: zod_1.z.enum(ALLOWED_BUCKETS),
    path: zod_1.z.string().min(1).max(500),
});
async function requestSignedUploadUrl(req, res) {
    const { bucket, path } = req.body;
    try {
        const result = await (0, storageService_1.createSignedUploadUrl)(bucket, path);
        res.json(result);
    }
    catch (err) {
        res.status(500).json({
            error: err instanceof Error ? err.message : "Failed to create signed upload URL",
        });
    }
}
