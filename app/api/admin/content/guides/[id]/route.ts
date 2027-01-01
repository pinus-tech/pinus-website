import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Guide, {
  GUIDE_CHAPTERS,
  type GuideChapter,
} from "@/lib/models/Guide";
import { requireAdmin } from "@/lib/utils/admin-auth";
import { slugify } from "@/lib/utils/slugify";

function normalizeSections(raw: unknown) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((s): s is Record<string, unknown> =>
      Boolean(s && typeof s === "object")
    )
    .map((s) => {
      const label = typeof s.label === "string" ? s.label.trim() : "";
      const rawAnchor = typeof s.anchorId === "string" ? s.anchorId.trim() : "";
      return {
        label,
        anchorId: slugify(rawAnchor || label),
      };
    })
    .filter((s) => s.label.length > 0 && s.anchorId.length > 0);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    await dbConnect();

    const guide = await Guide.findById(id);
    if (!guide) {
      return NextResponse.json({ error: "Guide not found" }, { status: 404 });
    }

    if (typeof body.title === "string") {
      const title = body.title.trim();
      if (!title) {
        return NextResponse.json(
          { error: "Title cannot be empty" },
          { status: 400 }
        );
      }
      guide.title = title;
    }
    if (typeof body.slug === "string") {
      const slug = slugify(body.slug);
      if (!slug) {
        return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
      }
      if (slug !== guide.slug) {
        const dup = await Guide.findOne({ slug, _id: { $ne: id } }).lean();
        if (dup) {
          return NextResponse.json(
            { error: `Slug "${slug}" is already in use` },
            { status: 409 }
          );
        }
        guide.slug = slug;
      }
    }
    if (
      typeof body.chapter === "string" &&
      (GUIDE_CHAPTERS as readonly string[]).includes(body.chapter)
    ) {
      guide.chapter = body.chapter as GuideChapter;
    }
    if (body.order !== undefined && Number.isFinite(Number(body.order))) {
      guide.order = Number(body.order);
    }
    if (Array.isArray(body.sections)) {
      guide.sections = normalizeSections(body.sections);
    }
    if (typeof body.content === "string") {
      guide.content = body.content;
    }
    if (typeof body.published === "boolean") {
      guide.published = body.published;
    }

    await guide.save();
    revalidatePath("/resources");

    return NextResponse.json({
      item: {
        id: guide._id.toString(),
        slug: guide.slug,
        title: guide.title,
        chapter: guide.chapter,
        order: guide.order,
        sections: guide.sections,
        content: guide.content ?? "",
        published: guide.published,
        createdAt: guide.createdAt,
        updatedAt: guide.updatedAt,
      },
    });
  } catch (error) {
    console.error("PATCH /api/admin/content/guides/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update guide" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    await dbConnect();
    const deleted = await Guide.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Guide not found" }, { status: 404 });
    }
    revalidatePath("/resources");
    return NextResponse.json({ message: "Guide deleted" });
  } catch (error) {
    console.error("DELETE /api/admin/content/guides/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete guide" },
      { status: 500 }
    );
  }
}
