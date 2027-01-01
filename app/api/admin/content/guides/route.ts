import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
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

export async function GET(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const guides = await Guide.find({})
      .sort({ chapter: 1, order: 1, createdAt: 1 })
      .lean();

    return NextResponse.json({
      items: guides.map((g) => ({
        id: g._id.toString(),
        slug: g.slug,
        title: g.title,
        chapter: g.chapter,
        order: g.order ?? 0,
        sections: Array.isArray(g.sections) ? g.sections : [],
        content: g.content ?? "",
        published: Boolean(g.published),
        createdAt: g.createdAt,
        updatedAt: g.updatedAt,
      })),
    });
  } catch (error) {
    console.error("GET /api/admin/content/guides error:", error);
    return NextResponse.json(
      { error: "Failed to load guides" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const title = typeof body.title === "string" ? body.title.trim() : "";
    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const rawSlug = typeof body.slug === "string" ? body.slug.trim() : "";
    const slug = slugify(rawSlug || title);
    if (!slug) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }

    const chapter: GuideChapter =
      typeof body.chapter === "string" &&
      (GUIDE_CHAPTERS as readonly string[]).includes(body.chapter)
        ? (body.chapter as GuideChapter)
        : "Before Acceptance";

    await dbConnect();

    const existing = await Guide.findOne({ slug }).lean();
    if (existing) {
      return NextResponse.json(
        { error: `A guide with slug "${slug}" already exists` },
        { status: 409 }
      );
    }

    const created = await Guide.create({
      slug,
      title,
      chapter,
      order: Number.isFinite(Number(body.order)) ? Number(body.order) : 0,
      sections: normalizeSections(body.sections),
      content: typeof body.content === "string" ? body.content : "",
      published: body.published !== false,
    });

    revalidatePath("/resources");

    return NextResponse.json(
      {
        item: {
          id: created._id.toString(),
          slug: created.slug,
          title: created.title,
          chapter: created.chapter,
          order: created.order,
          sections: created.sections,
          content: created.content ?? "",
          published: created.published,
          createdAt: created.createdAt,
          updatedAt: created.updatedAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/content/guides error:", error);
    return NextResponse.json(
      { error: "Failed to create guide" },
      { status: 500 }
    );
  }
}
