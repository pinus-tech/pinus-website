import { NextResponse } from "next/server";
import type { QueryFilter } from "mongoose";
import dbConnect from "@/lib/mongodb";
import Event, { type IEvent } from "@/lib/models/Event";

export async function GET(request: Request) {
  try {
    await dbConnect();

    const url = new URL(request.url);
    const subcommParam = url.searchParams.get("subcomm");
    const subcommModifiers = subcommParam
      ? subcommParam
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s && s !== "All")
      : [];

    const filter: QueryFilter<IEvent> = { published: true };
    if (subcommModifiers.length > 0) {
      filter.subcom = { $in: subcommModifiers };
    }

    const events = await Event.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .lean();

    const payload = events.map((event) => ({
      id: event._id.toString(),
      title: event.title,
      description: event.description ?? "",
      thumbnail: event.thumbnailUrl ?? "",
      subcom: event.subcom,
      category: event.category ?? "welfare",
      when: event.when ?? "",
      date: event.date ?? "",
      imageCredit: event.imageCredit ?? "",
      href: event.href ?? "",
      signupUrl: event.signupUrl ?? "",
      signupCloses: event.signupCloses ?? "",
    }));

    return NextResponse.json(payload);
  } catch (error) {
    console.error("GET /api/events error:", error);
    return NextResponse.json(
      { error: "Failed to fetch events." },
      { status: 500 }
    );
  }
}
