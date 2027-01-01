import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Guide from "@/lib/models/Guide";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const idOrSlug = searchParams.get("id")?.trim();

    if (!idOrSlug) {
      return NextResponse.json(
        { error: "Missing 'id' parameter in the query string." },
        { status: 400 }
      );
    }

    await dbConnect();

    let guide = await Guide.findOne({
      slug: idOrSlug.toLowerCase(),
      published: true,
    }).lean();

    if (!guide && mongoose.Types.ObjectId.isValid(idOrSlug)) {
      guide = await Guide.findOne({ _id: idOrSlug, published: true }).lean();
    }

    if (!guide) {
      return NextResponse.json({ error: "Guide not found." }, { status: 404 });
    }

    return NextResponse.json({
      id: guide._id.toString(),
      slug: guide.slug,
      title: guide.title,
      chapter: guide.chapter,
      sections: Array.isArray(guide.sections) ? guide.sections : [],
      content: guide.content ?? "",
    });
  } catch (error) {
    console.error("GET /api/guides-page error:", error);
    return NextResponse.json(
      { error: "Failed to fetch guide." },
      { status: 500 }
    );
  }
}
