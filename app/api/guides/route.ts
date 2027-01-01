import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Guide from "@/lib/models/Guide";

export async function GET() {
  try {
    await dbConnect();

    const guides = await Guide.find({ published: true })
      .sort({ order: 1, createdAt: 1 })
      .lean();

    const payload = guides.map((guide) => ({
      id: guide._id.toString(),
      slug: guide.slug,
      title: guide.title,
      chapter: guide.chapter,
      order: guide.order ?? 0,
      sections: Array.isArray(guide.sections) ? guide.sections : [],
    }));

    return NextResponse.json(payload);
  } catch (error) {
    console.error("GET /api/guides error:", error);
    return NextResponse.json(
      { error: "Failed to fetch guides." },
      { status: 500 }
    );
  }
}
