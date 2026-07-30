import type { Request, Response } from "express";
import { z } from "zod";
import { createSignedUploadUrl } from "../services/storageService";

// Whitelisted buckets only — never let the caller name an arbitrary bucket.
const ALLOWED_BUCKETS = [
  "maintenance-photos",
  "lease-documents",
  "signatures",
  "property-photos",
  "listing-photos",
] as const;

export const createSignedUploadUrlSchema = z.object({
  bucket: z.enum(ALLOWED_BUCKETS),
  path: z.string().min(1).max(500),
});

export async function requestSignedUploadUrl(req: Request, res: Response) {
  const { bucket, path } = req.body as {
    bucket: (typeof ALLOWED_BUCKETS)[number];
    path: string;
  };

  try {
    const result = await createSignedUploadUrl(bucket, path);
    res.json(result);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : "Failed to create signed upload URL",
    });
  }
}
