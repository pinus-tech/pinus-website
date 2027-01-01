export async function uploadContentImage(
  blob: Blob,
  filename: string,
  contentType: string
): Promise<string> {
  const formData = new FormData();
  const file = new File([blob], filename || "upload", {
    type: contentType || blob.type || "image/jpeg",
  });
  formData.append("file", file);
  formData.append("folder", "content");

  const res = await fetch("/api/media", {
    method: "POST",
    body: formData,
  });

  const data = (await res.json().catch(() => ({}))) as {
    url?: string;
    error?: string;
  };

  if (!res.ok || !data.url) {
    throw new Error(data.error || "Failed to upload image");
  }

  return data.url;
}
