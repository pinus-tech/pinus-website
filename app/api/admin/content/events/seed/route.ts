import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import Event from "@/lib/models/Event";
import { FEATURED_EVENTS } from "@/lib/content/events";
import { requireAdmin } from "@/lib/utils/admin-auth";

const CATEGORY_TO_SUBCOM = {
  welfare: "Welfare",
  career: "PPD",
  "open-day": "Core Exco",
  culture: "Core Exco",
} as const;

export async function POST(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();

    const existingTitles = new Set(
      (await Event.find({}, { title: 1 }).lean()).map((e) =>
        e.title.trim().toLowerCase()
      )
    );

    let importedCount = 0;
    for (let i = 0; i < FEATURED_EVENTS.length; i++) {
      const ev = FEATURED_EVENTS[i]!;
      if (existingTitles.has(ev.title.trim().toLowerCase())) {
        continue;
      }

      await Event.create({
        slug: ev.slug,
        title: ev.title,
        description: ev.description,
        subcom: CATEGORY_TO_SUBCOM[ev.category] ?? "Core Exco",
        category: ev.category,
        when: ev.when,
        ...(ev.date ? { date: ev.date } : {}),
        ...(ev.image ? { thumbnailUrl: ev.image } : {}),
        ...(ev.imageAlt ? { imageAlt: ev.imageAlt } : {}),
        ...(ev.imageCredit ? { imageCredit: ev.imageCredit } : {}),
        ...(ev.href ? { href: ev.href } : {}),
        ...(ev.signup?.url ? { signupUrl: ev.signup.url } : {}),
        ...(ev.signup?.closes ? { signupCloses: ev.signup.closes } : {}),
        featured: true,
        order: i,
        published: true,
      });

      existingTitles.add(ev.title.trim().toLowerCase());
      importedCount += 1;
    }

    const total = await Event.countDocuments({});

    revalidatePath("/");
    revalidatePath("/events");

    return NextResponse.json({ importedCount, total });
  } catch (error) {
    console.error("POST /api/admin/content/events/seed error:", error);
    return NextResponse.json(
      { error: "Failed to import starter events" },
      { status: 500 }
    );
  }
}
