import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import "./unity-tokens.css";

export interface OrganisationCardProps {
  name: string;
  /** Short label shown as an eyebrow, e.g. "Cultural productions". */
  kind?: string;
  /** One sentence. */
  description?: string;
  image?: string;
  /** Who and what is in the photo. */
  imageAlt: string;
  /** Names the photo needed while there is no image. */
  imageCaption?: string;
  /** CSS aspect ratio of the photo. */
  ratio?: string;
  /** Leave out when there is no real page: the card then has no link. */
  href?: string;
  /** Link text. Defaults to "Learn about {name}". */
  linkLabel?: string;
  /** Placeholder pattern, 0 to 2. */
  seed?: number;
}

/**
 * PINUS Unity OrganisationCard: photo, kind, name and one sentence.
 * Only for NUANSA, Misi Kami Peduli and the NUS CAC Angklung Ensemble.
 */
export function OrganisationCard({
  name,
  kind,
  description,
  image,
  imageAlt,
  imageCaption,
  ratio = "4/5",
  href,
  linkLabel: linkText = `Learn about ${name}`,
  seed = 0,
}: OrganisationCardProps) {
  const isExternal = href?.startsWith("http");
  const linkClass =
    "mt-4 inline-flex min-h-[44px] items-center gap-2 self-start rounded-[var(--radius-button)] text-[13px] font-bold uppercase leading-5 tracking-[0.1em] text-[var(--link)] underline-offset-4 hover:text-[var(--link-hover)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus-ring)]";
  const linkLabel = (
    <>
      {linkText}
      {isExternal ? (
        <>
          <span className="sr-only"> (opens another site)</span>
          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="shrink-0"
          />
        </>
      ) : (
        <ArrowRight
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0"
        />
      )}
    </>
  );

  return (
    <article className="flex min-w-0 flex-col">
      <div
        className="relative w-full overflow-hidden rounded-[var(--radius-media)] bg-[var(--media-bg)]"
        style={{ aspectRatio: ratio }}
      >
        {image ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1200px) 384px, (min-width: 720px) 33vw, 100vw"
            className="object-cover"
          />
        ) : (
          <PhotoPlaceholder caption={imageCaption} seed={seed} />
        )}
      </div>

      {kind ? (
        <p className="mt-6 text-[13px] font-bold uppercase leading-4 tracking-[0.2em] text-[var(--eyebrow)]">
          {kind}
        </p>
      ) : null}
      <h3 className="mt-2 break-words text-2xl font-semibold leading-8 text-[var(--ink-heading)]">
        {name}
      </h3>
      {description ? (
        <p className="mt-2 text-base leading-[26px] text-[var(--ink-muted)]">
          {description}
        </p>
      ) : null}

      {href ? (
        isExternal ? (
          <a href={href} rel="noopener noreferrer" className={linkClass}>
            {linkLabel}
          </a>
        ) : (
          <Link href={href} className={linkClass}>
            {linkLabel}
          </Link>
        )
      ) : null}
    </article>
  );
}
