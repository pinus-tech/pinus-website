/** Editorial source: the original app/page.tsx. Review copy with the content owner. */
export const introduction = {
  title: "The Indonesian student community at NUS",
  lead: "Meet people, share our culture, and find your place at NUS.",
  description: "Perhimpunan Indonesia at NUS (PINUS) brings Indonesian students together through social, cultural and educational activities. We help members adapt to life in Singapore, develop their talents and leadership skills, and build friendships across the NUS community.",
  image: "/hero-main-new.png",
  imagePosition: "center",
  aboutImage: "/about-us.jpg",
  aboutImageAlt: "PINUS members gathered together at the beach",
  aboutImageCredit: "Rayhan Adi Satrio",
};

export const vision = "To become an organization that aims to foster a sense of family and the spirit of mutual cooperation, as well as to provide a platform for Indonesian students at NUS to develop their potential, so they can contribute to both Indonesia and Singapore.";

// The old first mission repeated the vision verbatim. It is displayed as vision only.
export const missions = [
  { title: "Build friendships", text: "To serve as a platform for Indonesian students at NUS to build friendships and strengthen connections with one another." },
  { title: "Help students settle in", text: "To become a network hub for students, assisting members in adapting to the environment of NUS and Singapore." },
  { title: "Develop talents and leadership", text: "To provide a space for Indonesian students at NUS to develop talents and nurture leadership skills." },
  { title: "Bring people together", text: "To organize social, cultural, and educational activities for Indonesian and/or non-Indonesian students, without any political, ethnic, religious, racial, or group-based affiliations." },
  { title: "Represent our community", text: "To act as ambassadors and representatives of Indonesian students at NUS and in Singapore." },
] as const;

export type GalleryPhoto = {
  id: string;
  /** Path under public, e.g. /photos/agusnus.jpg. Omit until a real photo is available. */
  src?: string;
  alt: string;
  caption: string;
  objectPosition?: string;
};

// Asset requests, not claims about pictured events. Replace with approved real photos.
export const galleryPhotos: GalleryPhoto[] = [
  { id: "welcome", alt: "", caption: "Photo needed: members welcoming new students" },
  { id: "culture", alt: "", caption: "Photo needed: a PINUS cultural activity" },
  { id: "community", alt: "", caption: "Photo needed: members at a community gathering" },
  { id: "volunteering", alt: "", caption: "Photo needed: members volunteering together" },
  { id: "learning", alt: "", caption: "Photo needed: a student sharing session" },
  { id: "team", alt: "", caption: "Photo needed: the team behind an event" },
];
