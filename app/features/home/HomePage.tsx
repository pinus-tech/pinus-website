import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  aboutUsParagraphs,
  heroDescription,
  visionText,
  HOME_MISSIONS,
} from "@/lib/content/home";
import OrganisationList from "./OrganisationList";
import HomeEvents from "./HomeEvents";
import { homeStyles } from "./home-styles";
import { cn } from "@/app/components/lib/utils";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export default function HomePage() {
  return (
    <main id="main-content" className={cn(jakarta.className, homeStyles.page)}>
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
              <img src="/home/arrow-white.svg" width={26} height={26} alt="" />
            </Link>
            <Link
              href="/events"
              className={cn(homeStyles.button, homeStyles.buttonSecondary)}
            >
              Explore events{" "}
              <img src="/home/arrow-red.svg" width={24} height={24} alt="" />
            </Link>
          </div>
        </div>
        <Image
          src="/home/pinus-mark.png"
          width={420}
          height={423}
          alt=""
          priority
          unoptimized
          className={homeStyles.heroMark}
        />
      </section>

      <section
        className={cn(homeStyles.section, homeStyles.about)}
        aria-labelledby="about-title"
      >
        <div>
          <div className={homeStyles.aboutLabel}>
            <img src="/home/eyebrow-line.svg" width={45} height={4} alt="" />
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
            src="/home/about-community.png"
            alt="PINUS members gathered for a community group photo"
            fill
            sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 46vw, 654px"
            className={homeStyles.cover}
          />
        </div>
      </section>

      <section className={homeStyles.vision} aria-labelledby="vision-title">
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className={cn(homeStyles.visionLogo, homeStyles.visionLogoLeft)}
        />
        <div className={homeStyles.visionCopy}>
          <p className={homeStyles.eyebrow}>Vision</p>
          <h2 id="vision-title" className={homeStyles.heading}>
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
      <HomeEvents />
      <OrganisationList />
    </main>
  );
}
