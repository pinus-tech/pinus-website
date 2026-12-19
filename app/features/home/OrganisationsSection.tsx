import { OrganisationCard } from "@/app/components/unity/OrganisationCard";
import {
  ORGANISATIONS,
  ORGANISATIONS_SECTION,
} from "@/lib/content/organisations";
import "@/app/components/unity/unity-tokens.css";

/**
 * Homepage Organisations section (PINUS Unity landing page, section 3).
 * Hanif places it on the homepage after Vision and mission.
 *
 * The heading is written out here until the shared SectionHeading component
 * (Person 2) lands; then replace the <header> with SectionHeading.
 */
export default function OrganisationsSection() {
  const { eyebrow, title, lead } = ORGANISATIONS_SECTION;
  return (
    <section
      id="organisations"
      aria-labelledby="organisations-title"
      className="bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-8">
        <header className="mb-12 max-w-[720px]">
          <p className="flex items-center gap-3 text-[13px] font-bold uppercase leading-4 tracking-[0.2em] text-[var(--eyebrow)] before:h-0.5 before:w-7 before:shrink-0 before:bg-[var(--brand-yellow)] before:content-['']">
            {eyebrow}
          </p>
          <h2
            id="organisations-title"
            className="mt-4 text-[30px] font-bold leading-[38px] tracking-[-0.02em] text-[var(--ink-heading)] md:text-[40px] md:leading-[48px]"
          >
            {title}
          </h2>
          {lead ? (
            <p className="mt-4 text-lg leading-[30px] text-[var(--ink-muted)]">
              {lead}
            </p>
          ) : null}
        </header>

        <ul className="grid grid-cols-1 gap-12 min-[720px]:grid-cols-3 min-[720px]:gap-6">
          {ORGANISATIONS.map((organisation, index) => (
            <li key={organisation.slug}>
              <OrganisationCard {...organisation} seed={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
