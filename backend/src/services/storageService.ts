import { supabaseAdmin } from "../lib/supabase";

export type SignedUploadUrlResult = {
  signedUrl: string;
  path: string;
  token: string;
};

/**
 * Generates a Supabase Storage signed upload URL for a given bucket/path.
 * The returned token is used with the Supabase client's
 * `uploadToSignedUrl(path, token, file)` on the frontend — the actual file
 * bytes never pass through this backend.
 */
export async function createSignedUploadUrl(
  bucket: string,
  path: string,
): Promise<SignedUploadUrlResult> {
  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .createSignedUploadUrl(path);

  if (error || !data) {
    throw new Error(
      `Failed to create signed upload URL: ${error?.message ?? "unknown error"}`,
    );
  }

  return {
    signedUrl: data.signedUrl,
    path: data.path,
    token: data.token,
  };
}
