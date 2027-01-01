"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Skeleton } from "../components/ui/skeleton";
import { BlurFade } from "../components/ui/blur-fade";
import {
  guideHref,
  splitGuideDescriptionLine,
} from "@/lib/public-site/resources";

type Guide = {
  id: string;
  properties: {
    Name: {
      title: { plain_text: string }[];
    };
    Chapter: {
      select: { name: string } | null;
    };
    Description?: {
      rich_text: { plain_text: string }[];
    };
    Order?: {
      number: number | null;
    };
  };
};

type GuideLink = {
  label: string;
  blockId: string;
};

type GuideCard = {
  key: string;
  guideId: string;
  title: string;
  articleTitle: string;
  links: GuideLink[];
  headingBlockId: string;
};

const ROWS_PER_COLUMN = 6;
const BLUR_FADE_DELAY = 0.04;

const ADMINISTRATIVE_MATTERS_TITLE = "administrative matters";
const THINGS_TO_KNOW_TITLE = "things to know";

const categories = [
  { name: "Before Acceptance", type: "before" },
  { name: "After Acceptance", type: "after" },
] as const;

function getTitle(guide: Guide) {
  return guide.properties.Name.title
    .map((part) => part.plain_text)
    .join("");
}

function getDescriptionLinks(guide: Guide): GuideLink[] {
  return (guide.properties.Description?.rich_text ?? [])
    .map((part) => part.plain_text)
    .join("")
    .split("\n")
    .filter((line) => line.trim())
    .map(splitGuideDescriptionLine);
}

function createCards(guide: Guide): GuideCard[] {
  const title = getTitle(guide) || "Untitled guide";
  const links = getDescriptionLinks(guide);

  const originalCard: GuideCard = {
    key: guide.id,
    guideId: guide.id,
    title,
    articleTitle: title,
    links,
    headingBlockId: "",
  };

  if (title.trim().toLowerCase() !== ADMINISTRATIVE_MATTERS_TITLE) {
    return [originalCard];
  }

  const splitIndex = links.findIndex(
    (link) =>
      link.label.trim().toLowerCase() === THINGS_TO_KNOW_TITLE
  );

  if (splitIndex === -1) {
    return [originalCard];
  }

  return [
    {
      ...originalCard,
      key: `${guide.id}-admin`,
      links: links.slice(0, splitIndex),
    },
    {
      ...originalCard,
      key: `${guide.id}-things`,
      title: links[splitIndex].label,
      links: links.slice(splitIndex + 1),
      headingBlockId: links[splitIndex].blockId,
    },
  ];
}

export default function GuidesSection({
  type = "before",
}: {
  type?: "before" | "after";
}) {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const isAfterAcceptance = type === "after";
  const activeCategory = isAfterAcceptance ? 1 : 0;

  useEffect(() => {
    const controller = new AbortController();

    async function loadGuides() {
      try {
        const response = await fetch("/api/guides", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Could not load guides.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected guide response.");
        }

        if (!controller.signal.aborted) {
          setGuides(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(
            "We couldn’t load the guides. Please refresh to try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadGuides();

    return () => controller.abort();
  }, []);

  const query = search.trim().toLowerCase();

  const categoryGuides = guides
    .filter(
      (guide) =>
        guide.properties.Chapter.select?.name ===
        categories[activeCategory].name
    )
    .sort(
      (a, b) =>
        (a.properties.Order?.number ?? Infinity) -
        (b.properties.Order?.number ?? Infinity)
    );

  const guideCards = categoryGuides
    .flatMap(createCards)
    .filter((card) =>
      [card.title, ...card.links.map((link) => link.label)]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );

  return (
    <section
      id="guides"
      className="min-w-0 scroll-mt-24 bg-pn-bg-alt"
    >
      <div className="mx-auto min-w-0 [width:calc(100%_-_7.75rem)] max-w-[82.25rem] home-tablet:[width:calc(100%_-_6rem)] home-stack:[width:calc(100%_-_5rem)] home-phone:[width:calc(100%_-_3.5rem)] py-20">
      {/* Heading and search */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold text-pn-ink-heading">
          Guides
        </h2>

        <div>
          <label htmlFor="guide-search" className="sr-only">
            Search guides
          </label>

          <input
            id="guide-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search guides..."
            className="w-full border border-pn-line bg-pn-surface px-4 py-3 text-[0.75rem] leading-5 text-pn-ink placeholder:text-pn-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-pn-focus-ring md:w-72 md:text-[1rem] md:leading-6"
          />
        </div>
      </div>

        {/* Category links */}
        <nav
          aria-label="Guide categories"
          className="mt-6 flex flex-wrap gap-2"
        >
          {categories.map((category) => (
            <Link
              key={category.type}
              href={`/resources?tab=guides&type=${category.type}`}
              replace
              scroll={false}
              aria-current={type === category.type ? "page" : undefined}
              className={`px-6 py-3 text-[1rem] font-medium leading-[1.75rem] transition-colors home-stack:text-[0.75rem] home-stack:leading-[1.5rem] home-phone:flex-1 home-phone:whitespace-nowrap home-phone:px-2 home-phone:text-center ${
                type === category.type
                  ? "bg-pn-primary text-pn-on-primary hover:bg-pn-primary-hover"
                  : "bg-pn-surface text-pn-ink-heading hover:bg-pn-brand-yellow hover:text-pn-on-yellow"
              }`}
            >
              {category.name}
            </Link>
          ))}
        </nav>

        {/* Loading placeholders */}
        {loading && (
          <div role="status" aria-label="Loading guides">
            <span className="sr-only">Loading guides...</span>

            <div
              aria-hidden="true"
              className={`mt-8 flex gap-6 overflow-hidden pb-6 ${
                isAfterAcceptance ? "" : "md:grid md:grid-cols-3"
              }`}
            >
              {Array.from({ length: 3 }, (_, index) => (
                <div
                  key={index}
                  className={`rounded-sm border border-pn-line bg-pn-surface p-6 ${
                    isAfterAcceptance
                      ? "w-[19.25rem] shrink-0"
                      : "w-[17.5rem] min-w-0 shrink-0 md:w-auto"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Skeleton
                      skeletonColor="blue"
                      className="h-5 w-1 shrink-0"
                    />
                    <Skeleton
                      skeletonColor="blue"
                      className="h-5 w-3/4"
                    />
                  </div>

                  <div className="mt-6 space-y-4">
                    <Skeleton
                      skeletonColor="blue"
                      className="h-4 w-full"
                    />
                    <Skeleton
                      skeletonColor="blue"
                      className="h-4 w-4/5"
                    />
                    <Skeleton
                      skeletonColor="blue"
                      className="h-4 w-3/5"
                    />
                    <Skeleton
                      skeletonColor="blue"
                      className="h-4 w-4/5"
                    />
                    <Skeleton
                      skeletonColor="blue"
                      className="h-4 w-2/3"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {error && (
          <p className="mt-8 text-sm text-pn-tone-red-ink" role="alert">
            {error}
          </p>
        )}

        {/* Guide cards */}
        {!loading && !error && (
          <div
            key={type}
            id="guide-cards"
            role="region"
            aria-label={`${categories[activeCategory].name} guides`}
            tabIndex={0}
            className={`mt-8 flex min-w-0 gap-6 overflow-x-auto pb-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-pn-focus-ring [scrollbar-color:var(--pn-accent)_var(--pn-line)] [scrollbar-width:thin] ${
              isAfterAcceptance
                ? ""
                : "md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
            }`}
          >
            {guideCards.map((card, cardIndex) => {
              const columnCount = isAfterAcceptance
                ? Math.max(
                    1,
                    Math.ceil(card.links.length / ROWS_PER_COLUMN)
                  )
                : 1;

              const columns = isAfterAcceptance
                ? Array.from({ length: columnCount }, (_, index) =>
                    card.links.slice(
                      index * ROWS_PER_COLUMN,
                      (index + 1) * ROWS_PER_COLUMN
                    )
                  )
                : [card.links];

              const headingHref = guideHref(
                card.guideId,
                card.articleTitle,
                type,
                card.headingBlockId
              );

              return (
                <article
                  key={card.key}
                  className={`rounded-sm border border-pn-line bg-pn-surface p-6 ${
                    isAfterAcceptance
                      ? "shrink-0"
                      : "w-[17.5rem] min-w-0 shrink-0 md:w-auto"
                  }`}
                  style={
                    isAfterAcceptance
                      ? { width: `${columnCount * 16.25 + 3}rem` }
                      : undefined
                  }
                >
                  <BlurFade
                    delay={BLUR_FADE_DELAY * (cardIndex + 1.5)}
                    inView
                    className="h-full w-full"
                  >
                    <h3 className="border-l-2 border-pn-brand-red pl-3 text-[length:var(--pn-text-body-lg)] font-semibold leading-[var(--pn-leading-body-lg)] text-pn-ink-heading home-stack:text-[1rem] home-stack:leading-[1.75rem]">
                      <Link
                        href={headingHref}
                        className="hover:text-pn-link-hover hover:underline"
                      >
                        {card.title}
                      </Link>
                    </h3>

                    <div
                      className="mt-4 grid gap-6"
                      style={{
                        gridTemplateColumns:
                          `repeat(${columnCount}, minmax(0, 1fr))`,
                      }}
                    >
                      {columns.map((column, columnIndex) => (
                        <ul
                          key={columnIndex}
                          className="min-w-0 space-y-3"
                        >
                          {column.map((link, index) => (
                            <li key={`${link.blockId}-${index}`}>
                              <Link
                                href={guideHref(
                                  card.guideId,
                                  card.articleTitle,
                                  type,
                                  link.blockId
                                )}
                                className="block break-words text-[1rem] leading-[1.75rem] text-pn-ink-muted hover:text-pn-link-hover hover:underline home-stack:text-[0.875rem] home-stack:leading-[1.5rem]"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </BlurFade>
                </article>
              );
            })}

            {guideCards.length === 0 && (
              <p className="col-span-full py-8 text-sm text-pn-ink-muted">
                {query
                  ? "No matching guides in this category."
                  : "No guides available in this category yet."}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}