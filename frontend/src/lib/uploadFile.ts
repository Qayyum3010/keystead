import { supabase } from "@/lib/supabase";
import { apiClient } from "@/lib/apiClient";

export type UploadBucket =
  | "maintenance-photos"
  | "lease-documents"
  | "signatures"
  | "property-photos"
  | "listing-photos";

/**
 * Uploads a File directly to Supabase Storage via a backend-issued signed
 * upload URL — file bytes never pass through our API server. Returns a
 * public URL so the caller can store/display it immediately.
 */
export async function uploadFile(bucket: UploadBucket, file: File): Promise<string> {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${crypto.randomUUID()}.${ext}`;

  const { token } = await apiClient.post<{
    signedUrl: string;
    path: string;
    token: string;
  }>("/uploads/signed-url", { bucket, path });

  const { error } = await supabase.storage
    .from(bucket)
    .uploadToSignedUrl(path, token, file);

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  // NOTE: getPublicUrl only returns a working URL if the bucket is public.
  // Flagged in Section 16 — confirm maintenance-photos' visibility in
  // Supabase; if it's private, swap this for a backend-issued signed
  // download URL instead.
  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(path);
  return publicData.publicUrl;
}
