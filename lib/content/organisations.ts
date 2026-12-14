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
}

/** Heading text for the homepage Organisations section. */
export const ORGANISATIONS_SECTION = {
  eyebrow: "Organisations",
  title: "Our organisations",
  // CHECK: the lead is the design guide's example wording.
  lead: "PINUS runs three organisations. Each one welcomes new members.",
} as const;

export const ORGANISATIONS: readonly OrganisationRecord[] = [
  {
    slug: "nuansa",
    name: "NUANSA",
    kind: "Cultural productions",
    // CHECK: description wording.
    description:
      "Stages Indonesian cultural productions for the NUS community.",
    image: "/adhoc-thumbnail-latest-nuansa.jpeg",
    imageAlt: "NUANSA cast and crew on stage after a Keong Mas performance",
    // CHECK: link (official page or Instagram), if any.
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
    // CHECK: link, if any.
  },
  {
    slug: "angklung-ensemble",
    name: "NUS CAC Angklung Ensemble",
    kind: "NUS Cultural Activity Club",
    // CHECK: description wording.
    description:
      "Plays the angklung, a traditional Indonesian bamboo instrument.",
    image: "/adhoc-thumbnail-angklung.jpg",
    // CHECK: venue (looks like Saung Angklung Udjo) and who is in the photo.
    imageAlt: "A large group holding angklungs at Saung Angklung Udjo",
    // CHECK: link, if any.
  },
];
