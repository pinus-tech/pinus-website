import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import dbConnect from "@/lib/mongodb";
import Event from "@/lib/models/Event";
import {
  EVENT_CATEGORIES,
  type EventCategoryKey,
} from "@/lib/content/constants";
import { requireAdmin } from "@/lib/utils/admin-auth";
import { slugify } from "@/lib/utils/slugify";
import { isValidMediaUrl } from "@/lib/media/gridfs";

function isValidHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidLinkUrl(url: string): boolean {
  if (url.startsWith("/") && !url.startsWith("//")) return true;
  return isValidHttpUrl(url);
}

const YMD_RE = /^\d{4}-\d{2}-\d{2}$/;

function serializeEvent(ev: {
  _id: { toString(): string };
  slug?: string;
  title: string;
  description?: string;
  subcom: string;
  category?: string;
  when?: string;
  date?: string;
  thumbnailUrl?: string;
  imageAlt?: string;
  imageCredit?: string;
  href?: string;
  signupUrl?: string;
  signupCloses?: string;
  featured?: boolean;
  order?: number;
  published?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}) {
  return {
    id: ev._id.toString(),
    slug: ev.slug ?? "",
    title: ev.title,
    description: ev.description ?? "",
    subcom: ev.subcom,
    category: (ev.category ?? "welfare") as EventCategoryKey,
    when: ev.when ?? "",
    date: ev.date ?? "",
    thumbnailUrl: ev.thumbnailUrl ?? "",
    imageAlt: ev.imageAlt ?? "",
    imageCredit: ev.imageCredit ?? "",
    href: ev.href ?? "",
    signupUrl: ev.signupUrl ?? "",
    signupCloses: ev.signupCloses ?? "",
    featured: Boolean(ev.featured),
    order: ev.order ?? 0,
    published: Boolean(ev.published),
    createdAt: ev.createdAt,
    updatedAt: ev.updatedAt,
  };
}

export async function GET(req: NextRequest) {
  const admin = requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const events = await Event.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();

    return NextResponse.json({
      items: events.map(serializeEvent),
    });
  } catch (error) {
    console.error("GET /api/admin/content/events error:", error);
    return NextResponse.json(
      { error: "Failed to load events" },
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

    const thumbnailUrl =
      typeof body.thumbnailUrl === "string" ? body.thumbnailUrl.trim() : "";
    if (thumbnailUrl && !isValidMediaUrl(thumbnailUrl)) {
      return NextResponse.json(
        {
          error:
            "Thumbnail must be an uploaded media path, local /path, or HTTPS URL",
        },
        { status: 400 }
      );
    }

    const href = typeof body.href === "string" ? body.href.trim() : "";
    if (href && !isValidLinkUrl(href)) {
      return NextResponse.json(
        { error: "Event link must be a valid URL or relative /path" },
        { status: 400 }
      );
    }

    const signupUrl =
      typeof body.signupUrl === "string" ? body.signupUrl.trim() : "";
    if (signupUrl && !isValidHttpUrl(signupUrl)) {
      return NextResponse.json(
        { error: "Sign-up URL must use http or https" },
        { status: 400 }
      );
    }

    const date = typeof body.date === "string" ? body.date.trim() : "";
    if (date && !YMD_RE.test(date)) {
      return NextResponse.json(
        { error: "Date must be in YYYY-MM-DD format" },
        { status: 400 }
      );
    }

    const signupCloses =
      typeof body.signupCloses === "string" ? body.signupCloses.trim() : "";
    if (signupCloses && !YMD_RE.test(signupCloses)) {
      return NextResponse.json(
        { error: "Sign-up closing date must be in YYYY-MM-DD format" },
        { status: 400 }
      );
    }

    const category: EventCategoryKey =
      typeof body.category === "string" &&
      (EVENT_CATEGORIES as readonly string[]).includes(body.category)
        ? (body.category as EventCategoryKey)
        : "welfare";

    const rawSlug = typeof body.slug === "string" ? body.slug.trim() : "";
    const slug = slugify(rawSlug || title) || undefined;

    await dbConnect();

    const created = await Event.create({
      ...(slug ? { slug } : {}),
      title,
      description:
        typeof body.description === "string" ? body.description.trim() : "",
      subcom:
        typeof body.subcom === "string" && body.subcom.trim()
          ? body.subcom.trim()
          : "Core Exco",
      category,
      when: typeof body.when === "string" ? body.when.trim() : "",
      ...(date ? { date } : {}),
      ...(thumbnailUrl ? { thumbnailUrl } : {}),
      ...(typeof body.imageAlt === "string" && body.imageAlt.trim()
        ? { imageAlt: body.imageAlt.trim() }
        : {}),
      ...(typeof body.imageCredit === "string" && body.imageCredit.trim()
        ? { imageCredit: body.imageCredit.trim() }
        : {}),
      ...(href ? { href } : {}),
      ...(signupUrl ? { signupUrl } : {}),
      ...(signupCloses ? { signupCloses } : {}),
      featured: body.featured === true,
      order: Number.isFinite(Number(body.order)) ? Number(body.order) : 0,
      published: body.published !== false,
    });

    revalidatePath("/");
    revalidatePath("/events");

    return NextResponse.json(
      { item: serializeEvent(created) },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/admin/content/events error:", error);
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    );
  }
}
