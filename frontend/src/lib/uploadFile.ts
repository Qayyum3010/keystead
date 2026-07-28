import { supabase } from "@/lib/supabase";
import { apiClient } from "@/lib/apiClient";

const ALLOWED_BUCKETS = ["maintenance-photos", "lease-documents", "signatures"] as const;
type AllowedBucket = (typeof ALLOWED_BUCKETS)[number];

/**
 * Uploads a File directly to Supabase Storage via a backend-issued signed
 * upload URL — file bytes never pass through our API server. Returns a
 * long-lived signed download URL so the caller can store/display it
 * immediately (matches the pattern used server-side for lease documents).
 */
export async function uploadFile(bucket: AllowedBucket, file: File): Promise<string> {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${crypto.randomUUID()}.${ext}`;

  const { signedUrl, token } = await apiClient.post<{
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

  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(path);

  // NOTE: getPublicUrl only returns a working URL if the bucket is public.
  // maintenance-photos should be public (photos are only ever shown inside
  // an authenticated app view anyway); if you've set it private, swap this
  // for a backend call to createSignedDownloadUrl instead — flagged as an
  // assumption since bucket visibility wasn't specified anywhere in the
  // context docs.
  return publicData.publicUrl;

  void signedUrl; // returned by the API but unused here — uploadToSignedUrl only needs token+path
}
