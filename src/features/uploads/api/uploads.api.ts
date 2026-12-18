import { apiClient } from "@/services/api/apiClient";
import { env } from "@/config/env";
import type { CollectionResponse } from "@/types/collections";

interface SignedUpload {
  url: string;
  key: string;
}

function signUpload(filename: string, size: number) {
  return apiClient.post<CollectionResponse<SignedUpload>>("/web/admin/uploads/sign", {
    filename,
    size,
  });
}

/** Signs an upload, PUTs the file straight to R2, and returns its public URL. */
export async function uploadFile(file: File): Promise<string> {
  const { data } = await signUpload(file.name, file.size);
  // Bypass apiClient here: the signed URL carries its own query-string auth,
  // and sending our API bearer token alongside it can break R2's signature check.
  const response = await fetch(data.url, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type || "application/octet-stream" },
  });
  if (!response.ok) throw new Error(`Upload failed (${response.status})`);
  return `${env.NEXT_PUBLIC_MEDIA_URL}/${data.key}`;
}
