import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Circle } from "lucide-react";
import { cn } from "@/app/components/lib/utils";
import { ButtonLink } from "@/app/components/ui/button";

const HOME_MISSIONS = [
  {
    title: "Build friendships",
    description:
      "To serve as a platform for Indonesian students at NUS to build friendships and strengthen connections with one another.",
    tone: "bg-pn-home-mission-red-bg [--mission-ink:var(--pn-tone-red-ink)] [--mission-number:var(--pn-brand-red)]",
  },
  {
    title: "Help you adapt",
    description:
      "To become a network hub for students, assisting members in adapting to the environment of NUS and Singapore.",
    tone: "bg-pn-home-mission-yellow-bg [--mission-ink:var(--pn-tone-yellow-ink)] [--mission-number:var(--pn-brand-yellow)]",
  },
  {
    title: "Grow talent",
    description:
      "To provide a space for Indonesian students at NUS to develop talents and nurture leadership skills.",
    tone: "bg-pn-home-mission-blue-bg [--mission-ink:var(--pn-tone-blue-ink)] [--mission-number:var(--pn-tone-blue-ink)]",
  },
  {
    title: "Unite people",
    description:
      "To organize social, cultural, and educational activities for Indonesian and/or non-Indonesian students, without any political, ethnic, religious, racial, or group-based affiliations.",
    tone: "bg-pn-home-mission-yellow-bg [--mission-ink:var(--pn-tone-yellow-ink)] [--mission-number:var(--pn-brand-yellow)]",
  },
  {
    title: "Represent Indonesia",
    description:
      "To act as ambassadors and representatives of Indonesian students at NUS and in Singapore.",
    tone: "bg-pn-home-mission-red-bg [--mission-ink:var(--pn-tone-red-ink)] [--mission-number:var(--pn-brand-red)]",
  },
] as const;

type HomeEvent = {
  title: string;
  image: string;
  alt: string;
  crop?: string;
};

// Curated landing-page photos; /events continues to display live event data.
const HOME_EVENTS: readonly HomeEvent[] = [
  {
    title: "AGUSNUS 2026",
    image: "/home/event-agusnus.png",
    alt: "Students taking part in an outdoor sack race at AGUSNUS",
    crop: "absolute left-[0] top-[0.12%] w-full h-[129.36%] max-w-none",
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
    crop: "absolute left-[0] top-[-31.11%] w-[112.7%] h-[145.79%] max-w-none",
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
    <main
      id="main-content"
      className="text-pn-home-ink bg-pn-bg pb-[4.8125rem] [&_a:focus-visible]:[outline:3px_solid_var(--pn-focus-ring)] [&_a:focus-visible]:outline-offset-[5px] [&_a_img]:shrink-0 home-stack:pb-16 motion-reduce:[&_a]:transition-none"
    >
      {/* Hero */}
      <section
        className="grid grid-cols-[minmax(0,_818fr)_minmax(0,_420fr)] items-center gap-[0.625rem] max-w-[78rem] [width:calc(100%_-_12rem)] pt-16 [margin-inline:auto] home-tablet:[width:calc(100%_-_4rem)] home-stack:[width:calc(100%_-_2.5rem)] home-stack:grid-cols-[1fr] home-stack:pt-10 home-stack:gap-8"
        aria-labelledby="home-title"
      >
        <div className="flex flex-col items-start gap-6 home-stack:gap-5">
          <div className="w-full">
            <p className="text-[length:clamp(1.125rem,_1.704vw,_1.5335rem)] leading-[1.9375rem] home-stack:text-[length:1.0625rem] home-stack:leading-[1.625rem]">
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
                className="[width:min(100%,_35.8125rem)] h-auto mt-4 home-stack:max-w-[27.5rem]"
              />
            </h1>
          </div>
          <p className="max-w-[48.1875rem] text-pn-eyebrow text-[length:1.5rem] leading-[1.875rem] home-tablet:text-[length:1.25rem] home-tablet:leading-[1.75rem] home-stack:text-[length:1.125rem] home-stack:leading-[1.75rem]">
            Whether you&apos;re preparing to join NUS or already studying here,
            PINUS connects you with the Indonesian community, student
            experiences, and resources to support your journey.
          </p>
          <div className="flex flex-wrap [gap:1rem_2.375rem] home-tablet:gap-3 home-phone:items-start home-phone:flex-col">
            <ButtonLink href="/resources" size="hero">
              Read student guides{" "}
              <ArrowRight
                size={26}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0"
              />
            </ButtonLink>
            <ButtonLink href="/events" size="hero" outline>
              Explore events{" "}
              <ArrowRight
                size={24}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0"
              />
            </ButtonLink>
          </div>
        </div>
        <Image
          src="/logo-icon-pinus.svg"
          width={420}
          height={423}
          alt=""
          priority
          unoptimized
          className="w-full h-auto home-stack:[width:min(64%,_17.5rem)] home-stack:justify-self-center"
        />
      </section>

      {/* About */}
      <section
        className="[width:calc(100%_-_7.75rem)] [margin-inline:auto] mt-[8.25rem] home-tablet:[width:calc(100%_-_4rem)] home-tablet:mt-[5.5rem] home-stack:[width:calc(100%_-_2.5rem)] home-stack:mt-16 max-w-[79.625rem] grid grid-cols-[minmax(0,_572fr)_minmax(0,_654fr)] gap-12 [align-items:start] [&_h2]:mb-3 home-tablet:gap-8 home-tablet:items-center home-stack:grid-cols-[1fr] home-stack:gap-7"
        aria-labelledby="about-title"
      >
        <div>
          <div className="flex items-center gap-[0.625rem] mb-3">
            <span
              aria-hidden="true"
              className="h-1 w-[2.8125rem] shrink-0 rounded-full bg-pn-brand-yellow"
            />
            <p className="text-pn-eyebrow text-[length:0.8125rem] font-bold leading-[1.25rem] tracking-[0.1em] uppercase">
              Who we are
            </p>
          </div>
          <h2
            id="about-title"
            className="text-pn-ink-heading text-[length:clamp(2.25rem,_3.89vw,_3.5rem)] font-bold leading-[1.1072] tracking-[-0.025em]"
          >
            About Us
          </h2>
          <div className="text-[length:var(--pn-text-body-lg)] leading-[var(--pn-leading-body-lg)] [&_p_+_p]:mt-[1.875rem] home-stack:text-[length:1rem] home-stack:leading-[1.75rem] home-stack:[&_p_+_p]:mt-5">
            <p>
              Perhimpunan Indonesia at NUS (PINUS) is a student organisation
              dedicated to fostering a strong sense of community among
              Indonesian students at the National University of Singapore (NUS).
            </p>
            <p>
              Through a variety of social, cultural, and educational events, we
              aim to preserve and promote Indonesian culture, while also helping
              members adapt to life in Singapore. PINUS serves as a platform for
              students to develop their talents, strengthen leadership skills,
              and build lifelong friendships with fellow Indonesians and the
              wider NUS community.
            </p>
          </div>
        </div>
        <div className="relative aspect-[654_/_410] overflow-hidden rounded-[0.75rem]">
          <Image
            src="/hero-guides.jpeg"
            alt="PINUS members gathered for a community group photo"
            fill
            sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 46vw, 654px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Vision */}
      <section
        className="relative isolate overflow-hidden mt-[8.25rem] min-h-[20rem] grid place-items-center [padding:3.75rem_1.5rem] bg-pn-home-band text-pn-home-band-ink home-tablet:mt-[5.5rem] home-stack:mt-16 home-stack:[padding:3.5rem_1.5rem]"
        aria-labelledby="vision-title"
      >
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className="absolute max-w-none pointer-events-none [left:calc(50%_-_58.125rem)] top-[-17.125rem] w-[26.25rem] h-[30.5rem] [transform:rotate(56.33deg)_skewX(8.38deg)] home-stack:left-[-8.75rem] home-stack:top-[-8.4375rem] home-stack:w-[13.125rem] home-stack:h-[15.25rem]"
        />
        <div className="relative z-[1] max-w-[51rem] text-center">
          <p className="text-[length:0.8125rem] font-bold leading-[1.25rem] tracking-[0.1em] uppercase text-pn-brand-yellow">
            Vision
          </p>
          <h2
            id="vision-title"
            className="text-[length:clamp(2.25rem,_3.89vw,_3.5rem)] font-bold leading-[1.1072] tracking-[-0.025em] text-pn-home-band-ink"
          >
            Our Vision
          </h2>
          <p className="mt-3 text-[length:1.25rem] leading-[1.75rem] home-stack:text-[length:1.0625rem] home-stack:leading-[1.75rem]">
            To become an organisation that aims to foster a sense of family and
            the spirit of mutual cooperation, as well as to provide a platform
            for Indonesian students at NUS to develop their potential, so they
            can contribute to both Indonesia and Singapore.
          </p>
        </div>
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className="absolute w-[26.25rem] h-[26.4375rem] max-w-none pointer-events-none [left:calc(50%_+_32.1875rem)] top-[8rem] [transform:rotate(-135.71deg)] home-stack:left-[auto] home-stack:right-[-8.75rem] home-stack:top-[auto] home-stack:bottom-[-5.3125rem] home-stack:w-[13.125rem] home-stack:h-[13.1875rem]"
        />
      </section>

      {/* Mission */}
      <section
        className="[width:calc(100%_-_7.75rem)] max-w-[82.25rem] [margin-inline:auto] mt-[8.25rem] home-tablet:[width:calc(100%_-_4rem)] home-tablet:mt-[5.5rem] home-stack:[width:calc(100%_-_2.5rem)] home-stack:mt-16 grid grid-cols-[repeat(3,_minmax(0,_1fr))] [gap:3.5rem_2.125rem] home-tablet:[gap:1.75rem_1.25rem] home-stack:grid-cols-[repeat(2,_minmax(0,_1fr))] home-stack:gap-5 home-phone:grid-cols-[1fr]"
        aria-labelledby="mission-title"
      >
        <div className="flex flex-col items-center justify-center min-h-[20rem] text-center home-stack:[grid-column:1_/_-1] home-stack:min-h-[auto] home-stack:pb-3">
          <p className="text-pn-eyebrow text-[length:0.8125rem] font-bold leading-[1.25rem] tracking-[0.1em] uppercase">
            Our mission
          </p>
          <h2
            id="mission-title"
            className="text-pn-ink-heading text-[length:clamp(2.25rem,_3.89vw,_3.5rem)] font-bold leading-[1.1072] tracking-[-0.025em]"
          >
            What we do
          </h2>
        </div>
        {HOME_MISSIONS.map((mission, index) => (
          <article
            key={mission.title}
            className={cn(
              "grid grid-cols-[max-content_minmax(0,_1fr)] content-center [align-items:start] gap-6 min-h-[20rem] [padding:2.5rem_1.75rem] rounded-[0.5rem] home-tablet:gap-4 home-tablet:[padding:2.25rem_1.375rem] home-stack:min-h-[0] home-stack:[padding:1.75rem_1.25rem] home-stack:gap-3 home-phone:[padding:2rem_1.5rem]",
              mission.tone,
            )}
          >
            <span
              className="text-[color:var(--mission-number)] text-[length:2.5rem] font-bold leading-[3rem] tracking-[-0.02em] home-stack:text-[length:1.75rem] home-stack:leading-[2.125rem]"
              aria-hidden="true"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-[color:var(--mission-ink)] text-[length:clamp(1.625rem,_2.778vw,_2.5rem)] font-bold leading-[1.2] tracking-[-0.02em] home-stack:text-[length:1.625rem] home-stack:leading-[2.125rem]">
                {mission.title}
              </h3>
              <p className="mt-3 text-[length:var(--pn-text-body-lg)] leading-[var(--pn-leading-body-lg)] home-tablet:text-[length:1rem] home-tablet:leading-[1.625rem]">
                {mission.description}
              </p>
            </div>
          </article>
        ))}
      </section>
      {/* Events */}
      <section
        className="[width:calc(100%_-_7.75rem)] max-w-[82.25rem] [margin-inline:auto] mt-[8.25rem] home-tablet:[width:calc(100%_-_4rem)] home-tablet:mt-[5.5rem] home-stack:[width:calc(100%_-_2.5rem)] home-stack:mt-16"
        aria-labelledby="events-title"
      >
        <div className="flex items-end justify-between gap-6 [margin:0_0_2rem_2.375rem] home-stack:ml-[0] home-stack:gap-4">
          <div>
            <p className="text-pn-eyebrow text-[length:0.8125rem] font-bold leading-[1.25rem] tracking-[0.1em] uppercase">
              Events
            </p>
            <h2
              id="events-title"
              className="text-pn-ink-heading text-[length:clamp(2.25rem,_3.89vw,_3.5rem)] font-bold leading-[1.1072] tracking-[-0.025em]"
            >
              Our Events
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-pn-link text-[length:1rem] leading-[1.625rem] whitespace-nowrap hover:underline hover:text-pn-link-hover home-stack:whitespace-normal home-stack:text-[length:0.875rem]"
          >
            See more here{" "}
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0"
            />
          </Link>
        </div>
        <div className="grid gap-8 home-stack:gap-5">
          {eventRows.map((row, index) => (
            <div
              className="grid grid-cols-[minmax(0,_755fr)_minmax(0,_514fr)] gap-[2.9375rem] [&+_&]:grid-cols-[minmax(0,_529fr)_minmax(0,_755fr)] [&+_&]:gap-8 [&+_&_figure]:[height:clamp(16.25rem,_27.014vw,_24.3125rem)] [&+_&_figcaption]:left-[auto] [&+_&_figcaption]:right-[0.9375rem] [&+_&_figcaption]:bottom-[0.8125rem] home-stack:grid-cols-[1fr] home-stack:gap-5 home-stack:[&+_&]:grid-cols-[1fr] home-stack:[&+_&]:gap-5 home-stack:[&+_&_figure]:h-auto home-stack:[&+_&_figure]:aspect-[1.6]"
              key={index}
            >
              {row.map((event) => (
                <figure
                  key={event.title}
                  className="relative overflow-hidden rounded-[0.5rem] min-w-0 [height:clamp(17.5rem,_29.03vw,_26.125rem)] home-stack:h-auto home-stack:aspect-[1.6]"
                >
                  {event.crop ? (
                    // Native images allow the original Figma crop percentages;
                    // the remaining photos use Next Image with object-fit: cover.
                    <img
                      src={event.image}
                      alt={event.alt}
                      loading="lazy"
                      className={event.crop}
                    />
                  ) : (
                    <Image
                      src={event.image}
                      alt={event.alt}
                      fill
                      sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 53vw, 755px"
                      className="object-cover"
                    />
                  )}
                  <figcaption className="absolute bottom-[1.125rem] left-[1.0625rem] flex items-center gap-[0.625rem] [max-width:calc(100%_-_2.125rem)] [padding:0.125rem_0.5rem] bg-pn-bg-alt text-pn-home-ink text-[length:0.8125rem] font-bold leading-[1.25rem] tracking-[0.1em] uppercase home-stack:text-[length:0.6875rem] home-stack:gap-[0.4375rem] home-stack:tracking-[0.06em]">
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
        className="[width:calc(100%_-_7.75rem)] [margin-inline:auto] mt-[8.25rem] home-tablet:[width:calc(100%_-_4rem)] home-tablet:mt-[5.5rem] home-stack:[width:calc(100%_-_2.5rem)] home-stack:mt-16 max-w-[78.625rem]"
        aria-labelledby="organisations-title"
      >
        <div className="text-center mb-[2.8125rem] home-stack:mb-7">
          <p className="text-pn-eyebrow text-[length:0.8125rem] font-bold leading-[1.25rem] tracking-[0.1em] uppercase">
            Organisations
          </p>
          <h2
            id="organisations-title"
            className="text-pn-ink-heading text-[length:clamp(2.25rem,_3.89vw,_3.5rem)] font-bold leading-[1.1072] tracking-[-0.025em]"
          >
            Our Ad Hoc Organisations
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-[3.6875rem] home-tablet:gap-7 home-stack:grid-cols-[1fr] home-stack:gap-9 home-stack:max-w-[26.25rem] home-stack:[margin-inline:auto]">
          {AD_HOC_ORGANISATIONS.map((organisation) => (
            <article key={organisation.name}>
              <div className="relative aspect-[380_/_423] overflow-hidden rounded-[0.5rem]">
                <Image
                  src={organisation.image}
                  fill
                  sizes="(max-width: 900px) 420px, (max-width: 1440px) 27vw, 380px"
                  alt={organisation.name}
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-pn-ink-heading text-center text-[length:var(--pn-text-h3)] font-semibold leading-[var(--pn-leading-h3)] home-tablet:text-[length:1.25rem]">
                {organisation.name}
              </h3>
              <p className="text-pn-eyebrow text-center text-[length:1.25rem] font-semibold leading-[1.75rem] home-tablet:text-[length:1.0625rem]">
                {organisation.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
