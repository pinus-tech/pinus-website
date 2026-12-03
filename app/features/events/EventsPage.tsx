"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { usePublicData } from "@/lib/public-site/use-public-data";
import {
  EVENT_CATEGORIES,
  type PublicEvent,
} from "@/lib/content/event-categories";
import { ContentState } from "@/app/components/site/ContentState";
import EventCard from "./EventCard";

export default function EventsPage() {
  const params = useSearchParams();
  const requested = params.get("type") ?? "All";
  const selected = (EVENT_CATEGORIES as readonly string[]).includes(requested)
    ? requested
    : "All";
  const { data, loading, error, retry } =
    usePublicData<PublicEvent[]>("/api/events");
  // Fetch once and filter locally; the legacy API returns all rows for a no-match filter.
  const events = (Array.isArray(data) ? data : []).filter(
    (event) => selected === "All" || event.subcom === selected,
  );
  return (
    <>
      <nav
        aria-label="Event categories"
        className="mb-10 flex gap-4 overflow-x-auto pb-3"
      >
        {EVENT_CATEGORIES.map((category) => (
          <Link
            key={category}
            href={`/events?type=${encodeURIComponent(category)}`}
            scroll={false}
            aria-current={selected === category ? "page" : undefined}
            className={`shrink-0 rounded-2xl border border-blue-main px-4 py-2 ${selected === category ? "bg-blue-main font-semibold text-white" : "text-blue-main hover:bg-blue-main-10"}`}
          >
            {category}
          </Link>
        ))}
      </nav>
      {loading ? (
        <ContentState message="Loading events…" />
      ) : error ? (
        <ContentState error message={error} onRetry={retry} />
      ) : events.length === 0 ? (
        <ContentState message="No events found." />
      ) : (
        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <EventCard
              key={`${event.title}-${index}`}
              event={event}
              index={index}
            />
          ))}
        </div>
      )}
    </>
  );
}
