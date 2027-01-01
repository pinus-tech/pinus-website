import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventCard } from "@/app/components/unity/EventCard";
import dbConnect from "@/lib/mongodb";
import Event from "@/lib/models/Event";
import {
  EVENTS_SECTION,
  EVENT_CATEGORY_BADGES,
  FEATURED_EVENTS,
  MAX_EVENT_CARDS,
  getUpcomingEvents,
  isSignupOpen,
  todayInSingapore,
  type EventRecord,
} from "@/lib/content/events";
import "@/app/components/unity/unity-tokens.css";

async function loadFeaturedEventsFromDb(): Promise<EventRecord[] | null> {
  try {
    await dbConnect();
    const docs = await Event.find({ published: true, featured: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();

    if (docs.length === 0) return null;

    return docs.map((doc) => ({
      slug: doc.slug || doc._id.toString(),
      title: doc.title,
      description: doc.description || "",
      category: doc.category || "welfare",
      when: doc.when || "",
      date: doc.date || undefined,
      image: doc.thumbnailUrl || undefined,
      imageAlt: doc.imageAlt || doc.title,
      imageCredit: doc.imageCredit || undefined,
      href: doc.href || undefined,
      signup:
        doc.signupUrl && doc.signupCloses
          ? { url: doc.signupUrl, closes: doc.signupCloses }
          : doc.signupUrl
            ? { url: doc.signupUrl, closes: "2999-12-31" }
            : undefined,
    }));
  } catch {
    return null;
  }
}

export default async function EventsSection({
  events: eventsProp,
  today = todayInSingapore(),
}: {
  events?: readonly EventRecord[];
  today?: string;
}) {
  const events = eventsProp ?? (await loadFeaturedEventsFromDb()) ?? FEATURED_EVENTS;
  const upcoming = getUpcomingEvents(events, today);
  const others = events.filter((event) => !upcoming.includes(event));
  const shown = [...upcoming, ...others].slice(0, MAX_EVENT_CARDS);

  const focusRing =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus-ring)]";

  return (
    <section
      id="events"
      aria-labelledby="events-title"
      className="bg-[var(--bg-alt)] py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2
            id="events-title"
            className="text-[30px] font-bold leading-[38px] tracking-[-0.02em] text-[var(--ink-heading)] md:text-[40px] md:leading-[48px]"
          >
            {EVENTS_SECTION.title}
          </h2>
          <Link
            href={EVENTS_SECTION.seeAllHref}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-button)] border border-[var(--ink-heading)] px-4 text-xs font-bold uppercase leading-5 tracking-[0.1em] text-[var(--ink-heading)] hover:bg-[var(--hover-tint)] ${focusRing}`}
          >
            {EVENTS_SECTION.seeAllLabel}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </header>

        {shown.length === 0 ? (
          <p className="text-lg leading-[30px] text-[var(--ink-muted)]">
            {EVENTS_SECTION.empty}
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3">
            {shown.map((event, index) => {
              const badge = EVENT_CATEGORY_BADGES[event.category];
              const signupOpen = isSignupOpen(event, today);
              return (
                <li key={event.slug}>
                  <EventCard
                    title={event.title}
                    description={event.description}
                    category={badge.label}
                    tone={badge.tone}
                    date={event.when}
                    image={event.image}
                    imageAlt={event.imageAlt}
                    imageCaption={event.imageCaption}
                    imageCredit={event.imageCredit}
                    href={event.href}
                    cta={signupOpen ? "Sign up" : undefined}
                    ctaHref={signupOpen ? event.signup?.url : undefined}
                    seed={index}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
