import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";

export const MEDIA_BUCKET_NAME = "media";
export const MEDIA_MAX_BYTES = 1024 * 1024; // 1 MB

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
]);

export interface GridFSMediaMetadata {
  contentType: string;
  folder: string;
  uploadedBy: string;
}

export interface GridFSFileDoc {
  _id: mongoose.Types.ObjectId;
  length: number;
  filename: string;
  uploadDate: Date;
  metadata?: Partial<GridFSMediaMetadata>;
}

const GRIDFS_MEDIA_ID_RE = /^\/api\/media\/([a-f0-9]{24})(?:\/|$)/i;
const LOCAL_PUBLIC_PATH_RE = /^\/(?!\/)[a-zA-Z0-9._\-/]+$/;

export function sanitizeMediaFilename(filename: string): string {
  const cleaned = filename.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_+/g, "_");
  return cleaned.replace(/^\.+/, "") || "file";
}

export function extractGridFSMediaId(
  url: string | null | undefined
): string | null {
  if (!url || typeof url !== "string") return null;
  const match = url.trim().match(GRIDFS_MEDIA_ID_RE);
  return match ? match[1]! : null;
}

export function isValidMediaUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (GRIDFS_MEDIA_ID_RE.test(trimmed)) return true;
  if (LOCAL_PUBLIC_PATH_RE.test(trimmed)) return true;
  try {
    return new URL(trimmed).protocol === "https:";
  } catch {
    return false;
  }
}

async function getBucket() {
  await dbConnect();
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error("MongoDB database connection is not ready");
  }
  return new mongoose.mongo.GridFSBucket(db, { bucketName: MEDIA_BUCKET_NAME });
}

export async function uploadBufferToGridFS(params: {
  buffer: Buffer;
  filename: string;
  contentType: string;
  metadata: Omit<GridFSMediaMetadata, "contentType">;
}): Promise<{
  id: string;
  url: string;
  filename: string;
  contentType: string;
  size: number;
}> {
  const bucket = await getBucket();
  const safeName = sanitizeMediaFilename(params.filename);

  const fileId = await new Promise<mongoose.Types.ObjectId>(
    (resolve, reject) => {
      const uploadStream = bucket.openUploadStream(safeName, {
        metadata: {
          contentType: params.contentType,
          ...params.metadata,
        },
      });
      uploadStream.once("finish", () => {
        resolve(uploadStream.id as mongoose.Types.ObjectId);
      });
      uploadStream.once("error", reject);
      uploadStream.end(params.buffer);
    }
  );

  const id = fileId.toString();
  return {
    id,
    url: `/api/media/${id}/${encodeURIComponent(safeName)}`,
    filename: safeName,
    contentType: params.contentType,
    size: params.buffer.length,
  };
}

export async function getGridFSFile(id: string): Promise<{
  file: GridFSFileDoc;
  stream: NodeJS.ReadableStream;
} | null> {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const bucket = await getBucket();
  const objectId = new mongoose.Types.ObjectId(id);
  const files = await bucket.find({ _id: objectId }).limit(1).toArray();
  const file = files[0] as GridFSFileDoc | undefined;
  if (!file) return null;
  return {
    file,
    stream: bucket.openDownloadStream(objectId),
  };
}

export async function deleteGridFSFileById(id: string): Promise<boolean> {
  if (!mongoose.Types.ObjectId.isValid(id)) return false;
  try {
    const bucket = await getBucket();
    const objectId = new mongoose.Types.ObjectId(id);
    const files = await bucket.find({ _id: objectId }).limit(1).toArray();
    if (files.length === 0) return false;
    await bucket.delete(objectId);
    return true;
  } catch {
    return false;
  }
}

export async function deleteGridFSFileByUrl(
  url: string | null | undefined
): Promise<boolean> {
  const id = extractGridFSMediaId(url);
  if (!id) return false;
  return deleteGridFSFileById(id);
}
