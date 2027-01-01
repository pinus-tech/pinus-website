import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Event from "@/lib/models/Event";
import {
  EVENT_CATEGORIES,
  type EventCategoryKey,
} from "@/lib/content/constants";
import { requireAdmin } from "@/lib/utils/admin-auth";
import { slugify } from "@/lib/utils/slugify";
import { deleteGridFSFileByUrl, isValidMediaUrl } from "@/lib/media/gridfs";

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

    const ev = await Event.findById(id);
    if (!ev) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    const previousThumbnail = ev.thumbnailUrl;

    if (typeof body.title === "string") {
      const title = body.title.trim();
      if (!title) {
        return NextResponse.json(
          { error: "Title cannot be empty" },
          { status: 400 }
        );
      }
      ev.title = title;
    }
    if ("slug" in body) {
      const raw = typeof body.slug === "string" ? body.slug.trim() : "";
      ev.slug = raw ? slugify(raw) || undefined : undefined;
    }
    if (typeof body.description === "string") {
      ev.description = body.description.trim();
    }
    if (typeof body.subcom === "string" && body.subcom.trim()) {
      ev.subcom = body.subcom.trim();
    }
    if (
      typeof body.category === "string" &&
      (EVENT_CATEGORIES as readonly string[]).includes(body.category)
    ) {
      ev.category = body.category as EventCategoryKey;
    }
    if (typeof body.when === "string") {
      ev.when = body.when.trim();
    }
    if ("date" in body) {
      const d = typeof body.date === "string" ? body.date.trim() : "";
      if (d && !YMD_RE.test(d)) {
        return NextResponse.json(
          { error: "Date must be in YYYY-MM-DD format" },
          { status: 400 }
        );
      }
      ev.date = d || undefined;
    }
    if ("thumbnailUrl" in body) {
      const url =
        typeof body.thumbnailUrl === "string" ? body.thumbnailUrl.trim() : "";
      if (url && !isValidMediaUrl(url)) {
        return NextResponse.json(
          {
            error:
              "Thumbnail must be an uploaded media path, local /path, or HTTPS URL",
          },
          { status: 400 }
        );
      }
      ev.thumbnailUrl = url || undefined;
    }
    if ("imageAlt" in body) {
      const alt = typeof body.imageAlt === "string" ? body.imageAlt.trim() : "";
      ev.imageAlt = alt || undefined;
    }
    if ("imageCredit" in body) {
      const credit =
        typeof body.imageCredit === "string" ? body.imageCredit.trim() : "";
      ev.imageCredit = credit || undefined;
    }
    if ("href" in body) {
      const url = typeof body.href === "string" ? body.href.trim() : "";
      if (url && !isValidLinkUrl(url)) {
        return NextResponse.json(
          { error: "Event link must be a valid URL or relative /path" },
          { status: 400 }
        );
      }
      ev.href = url || undefined;
    }
    if ("signupUrl" in body) {
      const url =
        typeof body.signupUrl === "string" ? body.signupUrl.trim() : "";
      if (url && !isValidHttpUrl(url)) {
        return NextResponse.json(
          { error: "Sign-up URL must use http or https" },
          { status: 400 }
        );
      }
      ev.signupUrl = url || undefined;
    }
    if ("signupCloses" in body) {
      const d =
        typeof body.signupCloses === "string" ? body.signupCloses.trim() : "";
      if (d && !YMD_RE.test(d)) {
        return NextResponse.json(
          { error: "Sign-up closing date must be in YYYY-MM-DD format" },
          { status: 400 }
        );
      }
      ev.signupCloses = d || undefined;
    }
    if (typeof body.featured === "boolean") {
      ev.featured = body.featured;
    }
    if (body.order !== undefined && Number.isFinite(Number(body.order))) {
      ev.order = Number(body.order);
    }
    if (typeof body.published === "boolean") {
      ev.published = body.published;
    }

    await ev.save();

    if (previousThumbnail && previousThumbnail !== ev.thumbnailUrl) {
      await deleteGridFSFileByUrl(previousThumbnail);
    }

    revalidatePath("/");
    revalidatePath("/events");

    return NextResponse.json({
      item: {
        id: ev._id.toString(),
        slug: ev.slug ?? "",
        title: ev.title,
        description: ev.description ?? "",
        subcom: ev.subcom,
        category: ev.category,
        when: ev.when ?? "",
        date: ev.date ?? "",
        thumbnailUrl: ev.thumbnailUrl ?? "",
        imageAlt: ev.imageAlt ?? "",
        imageCredit: ev.imageCredit ?? "",
        href: ev.href ?? "",
        signupUrl: ev.signupUrl ?? "",
        signupCloses: ev.signupCloses ?? "",
        featured: Boolean(ev.featured),
        order: ev.order,
        published: ev.published,
        createdAt: ev.createdAt,
        updatedAt: ev.updatedAt,
      },
    });
  } catch (error) {
    console.error("PATCH /api/admin/content/events/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update event" },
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
    const deleted = await Event.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    if (deleted.thumbnailUrl) {
      await deleteGridFSFileByUrl(deleted.thumbnailUrl);
    }

    revalidatePath("/");
    revalidatePath("/events");

    return NextResponse.json({ message: "Event deleted" });
  } catch (error) {
    console.error("DELETE /api/admin/content/events/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete event" },
      { status: 500 }
    );
  }
}
