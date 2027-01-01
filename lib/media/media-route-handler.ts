import { NextRequest, NextResponse } from "next/server";
import {
  deleteGridFSFileById,
  getGridFSFile,
  sanitizeMediaFilename,
} from "@/lib/media/gridfs";
import { verifyToken } from "@/lib/utils/auth";

export async function handleGetMedia(id: string): Promise<NextResponse> {
  try {
    const result = await getGridFSFile(id);
    if (!result) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const { file, stream } = result;
    const contentType =
      file.metadata?.contentType || "application/octet-stream";
    const safeName = sanitizeMediaFilename(file.filename || "file");

    const webStream = new ReadableStream<Uint8Array>({
      start(controller) {
        let closed = false;
        const closeSafe = () => {
          if (!closed) {
            closed = true;
            try {
              controller.close();
            } catch {
              /* stream already closed */
            }
          }
        };

        stream.on("data", (chunk: Buffer | Uint8Array) => {
          if (closed) return;
          try {
            controller.enqueue(
              chunk instanceof Uint8Array ? chunk : new Uint8Array(chunk)
            );
          } catch {
            closed = true;
            if ("destroy" in stream && typeof stream.destroy === "function") {
              stream.destroy();
            }
          }
        });
        stream.on("end", closeSafe);
        stream.on("error", (err) => {
          if (!closed) {
            closed = true;
            controller.error(err);
          }
        });
      },
      cancel() {
        if ("destroy" in stream && typeof stream.destroy === "function") {
          stream.destroy();
        }
      },
    });

    return new NextResponse(webStream, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(file.length),
        "Content-Disposition": `inline; filename="${safeName}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("GET /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to load file" },
      { status: 500 }
    );
  }
}

export async function handleDeleteMedia(
  req: NextRequest,
  id: string
): Promise<NextResponse> {
  try {
    const token = req.cookies.get("auth-token")?.value;
    const user = token ? verifyToken(token) : null;
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const result = await getGridFSFile(id);
    if (!result) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    if (
      "destroy" in result.stream &&
      typeof result.stream.destroy === "function"
    ) {
      result.stream.destroy();
    }

    const isOwner = result.file.metadata?.uploadedBy === user.userId;
    if (!user.isAdmin && !user.isSuperAdmin && !isOwner) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await deleteGridFSFileById(id);
    return NextResponse.json({ message: "File deleted" });
  } catch (error) {
    console.error("DELETE /api/media error:", error);
    return NextResponse.json(
      { error: "Failed to delete file" },
      { status: 500 }
    );
  }
}
