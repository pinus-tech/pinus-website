import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Circle } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { homeStyles } from "./home-styles";
import { cn } from "@/app/components/lib/utils";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const heroDescription =
  "Whether you're preparing to join NUS or already studying here, PINUS connects you with the Indonesian community, student experiences, and resources to support your journey.";

const aboutUsParagraphs = [
  "Perhimpunan Indonesia at NUS (PINUS) is a student organisation dedicated to fostering a strong sense of community among Indonesian students at the National University of Singapore (NUS).",
  "Through a variety of social, cultural, and educational events, we aim to preserve and promote Indonesian culture, while also helping members adapt to life in Singapore. PINUS serves as a platform for students to develop their talents, strengthen leadership skills, and build lifelong friendships with fellow Indonesians and the wider NUS community.",
] as const;

const visionText =
  "To become an organisation that aims to foster a sense of family and the spirit of mutual cooperation, as well as to provide a platform for Indonesian students at NUS to develop their potential, so they can contribute to both Indonesia and Singapore.";

const HOME_MISSIONS = [
  {
    title: "Build friendships",
    description:
      "To serve as a platform for Indonesian students at NUS to build friendships and strengthen connections with one another.",
    tone: "missionRed",
  },
  {
    title: "Help you adapt",
    description:
      "To become a network hub for students, assisting members in adapting to the environment of NUS and Singapore.",
    tone: "missionYellow",
  },
  {
    title: "Grow talent",
    description:
      "To provide a space for Indonesian students at NUS to develop talents and nurture leadership skills.",
    tone: "missionBlue",
  },
  {
    title: "Unite people",
    description:
      "To organize social, cultural, and educational activities for Indonesian and/or non-Indonesian students, without any political, ethnic, religious, racial, or group-based affiliations.",
    tone: "missionYellow",
  },
  {
    title: "Represent Indonesia",
    description:
      "To act as ambassadors and representatives of Indonesian students at NUS and in Singapore.",
    tone: "missionRed",
  },
] as const;

type HomeEvent = {
  title: string;
  image: string;
  alt: string;
  crop?: "eventAgusnus" | "eventBonding";
};

// Curated landing-page photos; /events continues to display live event data.
const HOME_EVENTS: readonly HomeEvent[] = [
  {
    title: "AGUSNUS 2026",
    image: "/home/event-agusnus.png",
    alt: "Students taking part in an outdoor sack race at AGUSNUS",
    crop: "eventAgusnus",
  },
  {
    title: "PINUS Halloween: Sugar & Screams",
    image: "/home/event-halloween.png",
    alt: "PINUS members celebrating Halloween in costume",
  },
  {
    title: "Acai workshop",
    image: "/home/event-acai.png",
    alt: "PINUS members sharing an acai workshop",
  },
  {
    title: "Committee Bonding",
    image: "/home/event-bonding.png",
    alt: "PINUS committee members at a bonding gathering",
    crop: "eventBonding",
  },
];

const AD_HOC_ORGANISATIONS = [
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

export default function HomePage() {
  // The gallery alternates wide/narrow and narrow/wide photo rows.
  const eventRows = [HOME_EVENTS.slice(0, 2), HOME_EVENTS.slice(2)];

  return (
    <main id="main-content" className={cn(jakarta.className, homeStyles.page)}>
      {/* Hero */}
      <section className={homeStyles.hero} aria-labelledby="home-title">
        <div className={homeStyles.heroCopy}>
          <div className={homeStyles.heroTitle}>
            <p className={homeStyles.heroKicker}>
              The Indonesian Students’ Association at NUS
            </p>
            <h1 id="home-title">
              <span className="sr-only">PINUS — Perhimpunan Indonesia NUS</span>
              <Image
                src="/logo-text-pinus.svg"
                width={573}
                height={106}
                alt=""
                priority
                unoptimized
                className={homeStyles.wordmark}
              />
            </h1>
          </div>
          <p className={homeStyles.heroDescription}>{heroDescription}</p>
          <div className={homeStyles.heroActions}>
            <Link
              href="/resources"
              className={cn(homeStyles.button, homeStyles.buttonPrimary)}
            >
              Read student guides{" "}
              <ArrowRight
                size={26}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0"
              />
            </Link>
            <Link
              href="/events"
              className={cn(homeStyles.button, homeStyles.buttonSecondary)}
            >
              Explore events{" "}
              <ArrowRight
                size={24}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0"
              />
            </Link>
          </div>
        </div>
        <Image
          src="/logo-icon-pinus.svg"
          width={420}
          height={423}
          alt=""
          priority
          unoptimized
          className={homeStyles.heroMark}
        />
      </section>

      {/* About */}
      <section
        className={cn(homeStyles.section, homeStyles.about)}
        aria-labelledby="about-title"
      >
        <div>
          <div className={homeStyles.aboutLabel}>
            <span
              aria-hidden="true"
              className="h-1 w-[45px] shrink-0 rounded-full bg-pn-brand-yellow"
            />
            <p className={homeStyles.eyebrow}>Who we are</p>
          </div>
          <h2 id="about-title" className={homeStyles.heading}>
            About Us
          </h2>
          <div className={homeStyles.aboutText}>
            {aboutUsParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className={homeStyles.aboutImage}>
          <Image
            src="/hero-guides.jpeg"
            alt="PINUS members gathered for a community group photo"
            fill
            sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 46vw, 654px"
            className={homeStyles.cover}
          />
        </div>
      </section>

      {/* Vision */}
      <section
        className={homeStyles.vision}
        aria-labelledby="vision-title"
      >
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className={cn(homeStyles.visionLogo, homeStyles.visionLogoLeft)}
        />
        <div className={homeStyles.visionCopy}>
          <p className={cn(homeStyles.eyebrow, homeStyles.visionEyebrow)}>
            Vision
          </p>
          <h2
            id="vision-title"
            className={cn(homeStyles.heading, homeStyles.visionHeading)}
          >
            Our Vision
          </h2>
          <p className={homeStyles.visionText}>{visionText}</p>
        </div>
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className={cn(homeStyles.visionLogo, homeStyles.visionLogoRight)}
        />
      </section>

      {/* Mission */}
      <section
        className={cn(homeStyles.section, homeStyles.missions)}
        aria-labelledby="mission-title"
      >
        <div className={homeStyles.missionIntro}>
          <p className={homeStyles.eyebrow}>Our mission</p>
          <h2 id="mission-title" className={homeStyles.heading}>
            What we do
          </h2>
        </div>
        {HOME_MISSIONS.map((mission, index) => (
          <article
            key={mission.title}
            className={cn(homeStyles.missionCard, homeStyles[mission.tone])}
          >
            <span className={homeStyles.missionNumber} aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3 className={homeStyles.missionTitle}>{mission.title}</h3>
              <p className={homeStyles.missionText}>{mission.description}</p>
            </div>
          </article>
        ))}
      </section>
      {/* Events */}
      <section className={homeStyles.section} aria-labelledby="events-title">
        <div className={homeStyles.eventsHeader}>
          <div>
            <p className={homeStyles.eyebrow}>Events</p>
            <h2 id="events-title" className={homeStyles.heading}>
              Our Events
            </h2>
          </div>
          <Link href="/events" className={homeStyles.moreLink}>
            See more here{" "}
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0"
            />
          </Link>
        </div>
        <div className={homeStyles.eventGrid}>
          {eventRows.map((row, index) => (
            <div className={homeStyles.eventRow} key={index}>
              {row.map((event) => (
                <figure key={event.title} className={homeStyles.eventPhoto}>
                  {event.crop ? (
                    // Native images allow the original Figma crop percentages;
                    // the remaining photos use Next Image with object-fit: cover.
                    <img
                      src={event.image}
                      alt={event.alt}
                      loading="lazy"
                      className={homeStyles[event.crop]}
                    />
                  ) : (
                    <Image
                      src={event.image}
                      alt={event.alt}
                      fill
                      sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 53vw, 755px"
                      className={homeStyles.cover}
                    />
                  )}
                  <figcaption className={homeStyles.eventCaption}>
                    <Circle
                      size={10}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    {event.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Ad hoc organisations */}
      <section
        className={cn(homeStyles.section, homeStyles.organisations)}
        aria-labelledby="organisations-title"
      >
        <div className={homeStyles.organisationHeader}>
          <p className={homeStyles.eyebrow}>Organisations</p>
          <h2 id="organisations-title" className={homeStyles.heading}>
            Our Ad Hoc Organisations
          </h2>
        </div>
        <div className={homeStyles.organisationGrid}>
          {AD_HOC_ORGANISATIONS.map((organisation) => (
            <article key={organisation.name}>
              <div className={homeStyles.organisationImage}>
                <Image
                  src={organisation.image}
                  fill
                  sizes="(max-width: 900px) 420px, (max-width: 1440px) 27vw, 380px"
                  alt={organisation.name}
                  className={homeStyles.cover}
                />
              </div>
              <h3 className={homeStyles.organisationName}>
                {organisation.name}
              </h3>
              <p className={homeStyles.organisationDescription}>
                {organisation.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
