/**
 * PINUS organisations shown on the homepage (PINUS Unity: OrganisationCard).
 *
 * To update: edit the records below. Keep `description` to one sentence.
 * Fields marked "CHECK" are drafts that the content owner has not confirmed yet.
 */
export interface OrganisationRecord {
  /** Stable id, lowercase with dashes. Used as the React key. */
  slug: string;
  name: string;
  /** Short label shown above the name, e.g. "Cultural productions". */
  kind: string;
  /** One sentence. */
  description: string;
  /** Path under /public. Leave out to show the brand placeholder. */
  image?: string;
  /** Says who and what is in the photo. Required, even without an image. */
  imageAlt: string;
  /** Shown on the placeholder when there is no image: names the photo needed. */
  imageCaption?: string;
  /** Where the card links to. Leave out if there is no real page yet. */
  href?: string;
  /** Link text. Leave out for "Learn about {name}"; say where it goes, e.g. "NUANSA on Instagram". */
  linkLabel?: string;
}

/** Heading text for the homepage Organisations section. */
export const ORGANISATIONS_SECTION: {
  eyebrow: string;
  title: string;
  /** Optional one-sentence intro under the title. Leave out for none. */
  lead?: string;
} = {
  eyebrow: "Organisations",
  title: "Our organisations",
};

export const ORGANISATIONS: readonly OrganisationRecord[] = [
  {
    slug: "nuansa",
    name: "NUANSA",
    kind: "Cultural productions",
    description:
      "Stages Indonesian cultural productions for the NUS community.",
    image: "/adhoc-thumbnail-latest-nuansa.jpeg",
    imageAlt: "NUANSA cast and crew on stage after a Keong Mas performance",
    href: "https://www.instagram.com/nuansacp/",
    linkLabel: "NUANSA on Instagram",
  },
  {
    slug: "misi-kami-peduli",
    name: "Misi Kami Peduli",
    kind: "Volunteering initiative",
    // Date and place confirmed by the banner in the photo.
    description:
      "Runs community service trips, most recently to Nias, North Sumatra, in December 2024.",
    image: "/adhoc-thumbnail-latest-mkp.jpeg",
    imageAlt:
      "Misi Kami Peduli volunteers holding their banner in Nias, North Sumatra, December 2024",
    href: "https://www.misikamipeduli.com/",
  },
  {
    slug: "angklung-ensemble",
    name: "NUS CAC Angklung Ensemble",
    kind: "NUS Cultural Activity Club",
    // Summarised from the ensemble's About page (nusangklung.netlify.app/about).
    description:
      "Founded in 2007, it plays the angklung, a traditional Indonesian bamboo instrument, at its yearly concert and at events in and outside NUS.",
    image: "/adhoc-thumbnail-angklung.jpg",
    imageAlt: "A large group holding angklungs at Saung Angklung Udjo",
    // Instagram: https://www.instagram.com/nusangklung/
    href: "https://nusangklung.netlify.app/",
  },
];
