import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MEDIA_MAX_BYTES,
  uploadBufferToGridFS,
} from "@/lib/media/gridfs";
import { requireAdmin } from "@/lib/utils/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const admin = requireAdmin(req);
    if (!admin) {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const fileEntry = formData.get("file");

    if (!(fileEntry instanceof File)) {
      return NextResponse.json(
        { error: "Please attach an image file" },
        { status: 400 }
      );
    }

    if (fileEntry.size === 0) {
      return NextResponse.json({ error: "File is empty" }, { status: 400 });
    }

    if (fileEntry.size > MEDIA_MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be 1 MB or smaller" },
        { status: 400 }
      );
    }

    const contentType = fileEntry.type || "application/octet-stream";
    if (!ALLOWED_IMAGE_MIME_TYPES.has(contentType)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, GIF, and WebP images are supported" },
        { status: 400 }
      );
    }

    const arrayBuffer = await fileEntry.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const saved = await uploadBufferToGridFS({
      buffer,
      filename: fileEntry.name || "upload",
      contentType,
      metadata: {
        folder: "content",
        uploadedBy: admin.userId,
      },
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("POST /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}
