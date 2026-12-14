/**
 * Featured events on the homepage (PINUS Unity: EventCard).
 *
 * This is separate from lib/content/event-categories.ts, which lists the Notion
 * "Subcom" values used by the /events page.
 *
 * To update: edit FEATURED_EVENTS below, newest dated events first, then yearly
 * events without a date. The design shows three or six cards.
 * Fields marked "CHECK" are drafts that the content owner has not confirmed yet.
 */

/** Badge colours in PINUS Unity. Do not add new tones. */
export type Tone = "red" | "blue" | "yellow" | "neutral";

/** The four event categories in PINUS Unity. */
export type EventCategory = "welfare" | "career" | "open-day" | "culture";

/** Each category always shows the same badge text and colour. */
export const EVENT_CATEGORY_BADGES: Record<
  EventCategory,
  { label: string; tone: Tone }
> = {
  welfare: { label: "Welfare", tone: "red" },
  career: { label: "Career", tone: "blue" },
  "open-day": { label: "Open day", tone: "yellow" },
  culture: { label: "Culture", tone: "neutral" },
};

export interface EventRecord {
  /** Stable id, lowercase with dashes. Used as the React key. */
  slug: string;
  title: string;
  /** One sentence. */
  description: string;
  category: EventCategory;
  /** Date text shown on the card, e.g. "Every August" or "17 January 2027". */
  when: string;
  /** Next confirmed date as YYYY-MM-DD. Leave out if none is scheduled. */
  date?: string;
  /** Path under /public. Leave out to show the brand placeholder. */
  image?: string;
  /** Says who and what is in the photo. Required, even without an image. */
  imageAlt: string;
  /** Shown on the placeholder when there is no image: names the photo needed. */
  imageCaption?: string;
  /** Photographer's name, shown with the photo. */
  imageCredit?: string;
  /** Detail page, information page or photo album. Leave out if there is no real page yet. */
  href?: string;
  /** Registration form. The "Sign up" button only shows while sign-up is open. */
  signup?: {
    url: string;
    /** Last day to sign up, YYYY-MM-DD (Singapore time). */
    closes: string;
  };
}

/** Text for the homepage Events section. */
export const EVENTS_SECTION = {
  eyebrow: "Events",
  title: "Our events",
  seeAllLabel: "See all events",
  seeAllHref: "/events",
  /** Shown when no featured event has a confirmed future date. */
  noUpcoming: "No upcoming events are scheduled right now.",
  followLabel: "Follow PINUS on Instagram for new dates",
  /** Shown if the featured list is ever empty. */
  empty: "Events will appear here once they are announced.",
} as const;

/** The homepage shows at most this many event cards (the design allows 3 or 6). */
export const MAX_EVENT_CARDS = 6;

/** PINUS community photo album, maintained by Hans J. Himawan. */
const ALBUM_URL = "https://hanshimawan26.github.io/pinus-album/albums";

/**
 * Dated events (newest first) come from the PINUS photo album: names, dates,
 * places, links and photos. Photos are each album's cover image (1200px
 * version), saved in public/events/, used with the album owner's permission.
 */
export const FEATURED_EVENTS: readonly EventRecord[] = [
  {
    slug: "pinus-halloween-2026",
    title: "Pinus Halloween: Sugar and Screams",
    // A community social night, so Welfare and community. CHECK at review.
    category: "welfare",
    description: "A Halloween costume party at Yusof Ishak House.",
    when: "1 November 2026",
    date: "2026-11-01",
    image: "/events/pinus-halloween-2026.webp",
    imageAlt:
      "Four members dressed as Ninja Turtles in green costumes at Pinus Halloween",
    imageCredit: "Hans J. Himawan",
    href: `${ALBUM_URL}/halloween/`,
  },
  {
    slug: "acai-workshop-2026",
    title: "Acai Workshop",
    // Album: "Acai workshop at ERC by Welfare".
    category: "welfare",
    description: "An acai workshop at ERC, UTown, run by the Welfare team.",
    when: "10 October 2026",
    date: "2026-10-10",
    image: "/events/acai-workshop-2026.webp",
    imageAlt: "Members serving themselves at the acai workshop table at ERC, UTown",
    imageCredit: "Hans J. Himawan",
    href: `${ALBUM_URL}/acai-workshop/`,
  },
  {
    slug: "agusnus-2026",
    title: "AGUSNUS",
    // A national and cultural celebration, so Culture and stories.
    // CHECK at review: the design guide's example used Welfare.
    category: "culture",
    description: "Indonesia's Independence Day celebration at UTown Green.",
    when: "22 August 2026",
    date: "2026-08-22",
    image: "/events/agusnus-2026.webp",
    imageAlt: "A member jumping in a sack race at AGUSNUS on UTown Green",
    imageCredit: "Rayhan Adi Satrio",
    href: `${ALBUM_URL}/agusnus/`,
  },
  {
    slug: "pinus-orientation-2026",
    title: "Pinus Orientation",
    // Welcomes new students, so Open days and outreach. CHECK at review.
    // CHECK: description wording.
    category: "open-day",
    description: "Four days welcoming new students to NUS and PINUS.",
    when: "3 to 6 August 2026",
    date: "2026-08-03",
    image: "/events/pinus-orientation-2026.webp",
    imageAlt:
      "Pinus Orientation participants in purple shirts in a group photo in a lecture theatre",
    imageCredit: "Rayhan Adi Satrio",
    href: `${ALBUM_URL}/pinus-ori/`,
  },
  // Yearly events without a confirmed next date. Add `date` once it is set.
  {
    slug: "bukber-pinus",
    title: "BukBer PINUS",
    category: "welfare",
    // CHECK: description wording.
    description: "Members break the fast together during Ramadan.",
    when: "During Ramadan",
    imageAlt: "Members sharing an iftar meal at BukBer PINUS",
    imageCaption: "Photo: BukBer PINUS dinner",
    // CHECK: link, if any.
  },
  {
    slug: "pinus-open-day",
    title: "PINUS Open Day",
    category: "open-day",
    // CHECK: description wording and timing.
    description:
      "Prospective students learn about studying and living at NUS.",
    when: "Yearly",
    imageAlt: "Prospective students talking with PINUS members at Open Day",
    imageCaption: "Photo: PINUS Open Day",
    // CHECK: link, if any.
  },
];

/** Today's date in Singapore as YYYY-MM-DD, so results don't depend on the server's time zone. */
export function todayInSingapore(now: Date = new Date()): string {
  // The en-CA locale formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Singapore",
  }).format(now);
}

/** True while the event's sign-up form should be offered. */
export function isSignupOpen(
  event: EventRecord,
  today: string = todayInSingapore(),
): boolean {
  // YYYY-MM-DD strings sort in date order, so a string comparison works.
  return Boolean(event.signup) && today <= event.signup!.closes;
}

/** Events with a confirmed date today or later, soonest first. */
export function getUpcomingEvents(
  events: readonly EventRecord[],
  today: string = todayInSingapore(),
): EventRecord[] {
  return events
    .filter((event) => event.date !== undefined && event.date >= today)
    .sort((a, b) => a.date!.localeCompare(b.date!));
}
