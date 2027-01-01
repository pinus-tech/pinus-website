import { NextRequest } from "next/server";
import {
  handleDeleteMedia,
  handleGetMedia,
} from "@/lib/media/media-route-handler";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; filename: string }> }
) {
  const { id } = await params;
  return handleGetMedia(id);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; filename: string }> }
) {
  const { id } = await params;
  return handleDeleteMedia(req, id);
}
