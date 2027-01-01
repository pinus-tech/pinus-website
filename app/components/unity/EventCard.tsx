import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { ReactNode } from "react";
import type { Tone } from "@/lib/content/events";
import { Badge } from "./Badge";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import "./unity-tokens.css";

export interface EventCardProps {
  title: string;
  /** One sentence. */
  description?: string;
  /** Badge text, e.g. "Welfare". */
  category?: string;
  tone?: Tone;
  /** Date text, e.g. "22 August 2026" or "Every August". */
  date?: string;
  image?: string;
  /** Who and what is in the photo. */
  imageAlt: string;
  /** Names the photo needed while there is no image. */
  imageCaption?: string;
  /** Photographer's name, shown on the photo. */
  imageCredit?: string;
  /** Detail page or album. Without `cta`, the whole card links here. */
  href?: string;
  /** Button text, e.g. "Sign up". Only pass it while people can sign up. */
  cta?: string;
  /** Where the button goes, e.g. the registration form. */
  ctaHref?: string;
  /** Placeholder pattern, 0 to 2. */
  seed?: number;
}

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus-ring)]";

/** A Next.js Link for pages on this site, a plain <a> for other sites. */
function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  if (href.startsWith("http")) {
    return (
      <a href={href} rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/**
 * PINUS Unity EventCard: photo, badge, date, title and one sentence.
 * With `cta` it shows a full-width button; otherwise, with `href`, the whole
 * card is one link.
 */
export function EventCard({
  title,
  description,
  category,
  tone = "blue",
  date,
  image,
  imageAlt,
  imageCredit,
  href,
  cta,
  ctaHref,
  seed = 0,
}: EventCardProps) {
  const showButton = Boolean(cta && ctaHref);
  // The whole card is clickable only when there is a link and no button,
  // so there are never two overlapping links.
  const wholeCardLinks = Boolean(href) && !showButton;
  const isExternal = href?.startsWith("http");

  return (
    <article
      className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--surface)] transition-shadow ${
        wholeCardLinks
          ? // The whole card is the link, so the focus ring goes around the whole card.
            "hover:shadow-[var(--shadow-card-hover)] has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-[3px] has-[a:focus-visible]:outline-[var(--focus-ring)]"
          : ""
      }`}
    >
      <div className="relative aspect-[16/10] w-full border-b border-[var(--line)] bg-[var(--media-bg)]">
        {image ? (
          <>
            <Image
              src={image}
              alt={imageAlt}
              fill
              unoptimized={image.startsWith("/api/media/")}
              sizes="(min-width: 1200px) 384px, (min-width: 720px) 50vw, 100vw"
              className="object-cover"
            />
            {imageCredit ? (
              <span className="absolute bottom-2 right-2 rounded-[var(--radius-badge)] bg-black/60 px-1.5 py-0.5 text-[11px] leading-4 text-white">
                Photo: {imageCredit}
              </span>
            ) : null}
          </>
        ) : (
          <PhotoPlaceholder seed={seed} />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {category || date ? (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {category ? <Badge tone={tone}>{category}</Badge> : null}
            {date ? (
              <span className="inline-flex items-center gap-1.5 text-sm leading-[22px] text-[var(--ink-muted)]">
                <Calendar
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0"
                />
                {date}
              </span>
            ) : null}
          </div>
        ) : null}

        <h3 className="mt-4 break-words text-xl font-semibold leading-7 text-[var(--ink-heading)]">
          {href ? (
            <SmartLink
              href={href}
              className={`rounded-[2px] underline-offset-4 hover:underline ${
                wholeCardLinks
                  ? // Stretch the title link over the whole card; the card shows the focus ring.
                    "outline-none after:absolute after:inset-0"
                  : focusRing
              }`}
            >
              {title}
              {isExternal ? (
                <>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="ml-1 inline-block align-baseline"
                  />
                  <span className="sr-only"> (opens another site)</span>
                </>
              ) : null}
            </SmartLink>
          ) : (
            title
          )}
        </h3>

        {description ? (
          <p className="mt-2 text-base leading-[26px] text-[var(--ink-muted)]">
            {description}
          </p>
        ) : null}

        {showButton ? (
          // mt-auto pushes the button to the bottom so buttons line up across a row.
          <div className="mt-auto pt-6">
            <SmartLink
              href={ctaHref!}
              className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-[var(--radius-button)] border border-[var(--ink-heading)] px-4 text-[13px] font-bold uppercase leading-5 tracking-[0.1em] text-[var(--ink-heading)] hover:bg-[var(--hover-tint)] ${focusRing}`}
            >
              {cta}
            </SmartLink>
          </div>
        ) : null}
      </div>
    </article>
  );
}
