export const aboutUsParagraphs = [
  "Perhimpunan Indonesia at NUS (PINUS) is a student organization dedicated to fostering a strong sense of community among Indonesian students at the National University of Singapore (NUS).",
  "Through a variety of social, cultural, and educational events, we aim to preserve and promote Indonesian culture, while also helping members adapt to life in Singapore. PINUS serves as a platform for students to develop their talents, strengthen leadership skills, and build lifelong friendships with fellow Indonesians and the wider NUS community.",
] as const;

// Retain the plain-text export for consumers that need a single paragraph.
export const aboutUsText = aboutUsParagraphs.join(" ");
export const visionText =
  "To become an organization that aims to foster a sense of family and the spirit of mutual cooperation, as well as to provide a platform for Indonesian students at NUS to develop their potential, so they can contribute to both Indonesia and Singapore.";
export const missionsPoints = [
  "To become an organization that aims to foster a sense of family and the spirit of mutual cooperation, as well as to provide a platform for Indonesian students at NUS to develop their potential, so they can contribute to both Indonesia and Singapore.",
  "To serve as a platform for Indonesian students at NUS to build friendships and strengthen connections with one another.",
  "To become a network hub for students, assisting members in adapting to the environment of NUS and Singapore.",
  "To provide a space for Indonesian students at NUS to develop talents and nurture leadership skills.",
  "To organize social, cultural, and educational activities for Indonesian and/or non-Indonesian students, without any political, ethnic, religious, racial, or group-based affiliations.",
  "To act as ambassadors and representatives of Indonesian students at NUS and in Singapore.",
];

export const heroDescription =
  "Whether you're preparing to join NUS or already studying here, PINUS connects you with the Indonesian community, student experiences, and resources to support your journey.";

export const AD_HOC_ORGANISATIONS = [
  {
    name: "NUANSA",
    description: "Cultural Productions",
    image: "/adhoc-thumbnail-latest-nuansa.jpeg",
  },
  {
    name: "Misi Kami Peduli",
    description: "Volunteering Initiative",
    image: "/adhoc-thumbnail-latest-mkp.jpeg",
  },
  {
    name: "NUS CAC Angklung Ensemble",
    description: "NUS Cultural Activity Club",
    image: "/adhoc-thumbnail-angklung.jpg",
  },
] as const;

export const HOME_MISSIONS = [
  { title: "Build friendships", description: missionsPoints[1], tone: "missionRed" },
  { title: "Help you adapt", description: missionsPoints[2], tone: "missionYellow" },
  { title: "Grow talent", description: missionsPoints[3], tone: "missionBlue" },
  { title: "Unite people", description: missionsPoints[4], tone: "missionYellow" },
  { title: "Represent Indonesia", description: missionsPoints[5], tone: "missionRed" },
] as const;

type HomeEvent = {
  title: string;
  image: string;
  alt: string;
  dot: string;
  crop?: "eventAgusnus" | "eventBonding";
};

export const HOME_EVENTS: readonly HomeEvent[] = [
  { title: "AGUSNUS 2026", image: "/home/event-agusnus.png", alt: "Students taking part in an outdoor sack race at AGUSNUS", dot: "/home/caption-dot.svg", crop: "eventAgusnus" },
  { title: "PINUS Halloween: Sugar & Screams", image: "/home/event-halloween.png", alt: "PINUS members celebrating Halloween in costume", dot: "/home/caption-dot.svg" },
  { title: "Acai workshop", image: "/home/event-acai.png", alt: "PINUS members sharing an acai workshop", dot: "/home/caption-dot.svg" },
  { title: "Committee Bonding", image: "/home/event-bonding.png", alt: "PINUS committee members at a bonding gathering", dot: "/home/caption-dot-bonding.svg", crop: "eventBonding" },
];
