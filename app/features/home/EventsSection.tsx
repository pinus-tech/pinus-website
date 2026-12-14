import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EventCard } from "@/app/components/unity/EventCard";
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
import { SOCIAL_LINKS } from "@/lib/config/site";
import "@/app/components/unity/unity-tokens.css";

const instagram = SOCIAL_LINKS.find((link) => link.label === "Instagram");

/**
 * Homepage Events section (PINUS Unity landing page, section 4).
 * Hanif places it on the homepage after Organisations.
 *
 * Order: upcoming events (soonest first), then the rest of FEATURED_EVENTS in
 * file order. "Sign up" only shows while an event's sign-up is open.
 *
 * Dates are checked when the page is rendered. The homepage is a static page,
 * so it must re-render regularly (e.g. `export const revalidate = 3600` in the
 * page file), or "upcoming" will stay as it was on the day of the build.
 *
 * `events` and `today` can be passed in for testing; the homepage uses neither.
 */
export default function EventsSection({
  events = FEATURED_EVENTS,
  today = todayInSingapore(),
}: {
  events?: readonly EventRecord[];
  today?: string;
}) {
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
          <div>
            <p className="flex items-center gap-3 text-[13px] font-bold uppercase leading-4 tracking-[0.2em] text-[var(--eyebrow)] before:h-0.5 before:w-7 before:shrink-0 before:bg-[var(--brand-yellow)] before:content-['']">
              {EVENTS_SECTION.eyebrow}
            </p>
            <h2
              id="events-title"
              className="mt-4 text-[30px] font-bold leading-[38px] tracking-[-0.02em] text-[var(--ink-heading)] md:text-[40px] md:leading-[48px]"
            >
              {EVENTS_SECTION.title}
            </h2>
          </div>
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
          <>
            {upcoming.length === 0 ? (
              <p className="mb-8 border-l-2 border-[var(--brand-yellow)] pl-4 text-base leading-[26px] text-[var(--ink-muted)]">
                {EVENTS_SECTION.noUpcoming}{" "}
                {instagram ? (
                  <a
                    href={instagram.href}
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 rounded-[2px] font-semibold text-[var(--link)] underline underline-offset-4 hover:text-[var(--link-hover)] ${focusRing}`}
                  >
                    {EVENTS_SECTION.followLabel}
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens Instagram)</span>
                  </a>
                ) : null}
              </p>
            ) : null}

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
          </>
        )}
      </div>
    </section>
  );
}
