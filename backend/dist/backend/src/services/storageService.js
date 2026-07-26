"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSignedUploadUrl = createSignedUploadUrl;
exports.uploadBuffer = uploadBuffer;
exports.createSignedDownloadUrl = createSignedDownloadUrl;
const supabase_1 = require("../lib/supabase");
/**
 * Generates a Supabase Storage signed upload URL for a given bucket/path.
 * The returned token is used with the Supabase client's
 * `uploadToSignedUrl(path, token, file)` on the frontend — the actual file
 * bytes never pass through this backend.
 */
async function createSignedUploadUrl(bucket, path) {
    const { data, error } = await supabase_1.supabaseAdmin.storage
        .from(bucket)
        .createSignedUploadUrl(path);
    if (error || !data) {
        throw new Error(`Failed to create signed upload URL: ${error?.message ?? "unknown error"}`);
    }
    return {
        signedUrl: data.signedUrl,
        path: data.path,
        token: data.token,
    };
}
/**
 * Server-side upload of file bytes generated in-process (e.g. a lease PDF
 * built with pdf-lib) — distinct from createSignedUploadUrl above, which is
 * for client-originated uploads. Used by 4.17.2 (lease PDF generation) to
 * push the generated PDF straight into Supabase Storage without a round
 * trip through the frontend. Overwrites any existing object at the same
 * path (upsert: true) so regenerating a lease's PDF (e.g. on renewal, or
 * after a term update) is idempotent rather than erroring on a duplicate
 * path.
 */
async function uploadBuffer(bucket, path, data, contentType) {
    const { data: result, error } = await supabase_1.supabaseAdmin.storage
        .from(bucket)
        .upload(path, data, {
        contentType,
        upsert: true,
    });
    if (error || !result) {
        throw new Error(`Failed to upload file: ${error?.message ?? "unknown error"}`);
    }
    return { path: result.path };
}
/**
 * Generates a time-limited signed download URL for a private bucket object.
 * Used to serve the generated lease PDF back to the caller without making
 * the lease-documents bucket public. Default expiry: 1 hour.
 */
async function createSignedDownloadUrl(bucket, path, expiresInSeconds = 3600) {
    const { data, error } = await supabase_1.supabaseAdmin.storage
        .from(bucket)
        .createSignedUrl(path, expiresInSeconds);
    if (error || !data) {
        throw new Error(`Failed to create signed download URL: ${error?.message ?? "unknown error"}`);
    }
    return data.signedUrl;
}
