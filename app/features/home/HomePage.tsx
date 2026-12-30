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
import styles from "./home.module.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export default function HomePage() {
  return (
    <main id="main-content" className={`${jakarta.className} ${styles.page}`}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <div className={styles.heroTitle}>
            <p className={styles.heroKicker}>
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
                className={styles.wordmark}
              />
            </h1>
          </div>
          <p className={styles.heroDescription}>{heroDescription}</p>
          <div className={styles.heroActions}>
            <Link
              href="/resources"
              className={`${styles.button} ${styles.buttonPrimary}`}
            >
              Read student guides{" "}
              <img src="/home/arrow-white.svg" width={26} height={26} alt="" />
            </Link>
            <Link
              href="/events"
              className={`${styles.button} ${styles.buttonSecondary}`}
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
          className={styles.heroMark}
        />
      </section>

      <section
        className={`${styles.section} ${styles.about}`}
        aria-labelledby="about-title"
      >
        <div>
          <div className={styles.aboutLabel}>
            <img src="/home/eyebrow-line.svg" width={45} height={4} alt="" />
            <p className={styles.eyebrow}>Who we are</p>
          </div>
          <h2 id="about-title" className={styles.heading}>
            About Us
          </h2>
          <div className={styles.aboutText}>
            {aboutUsParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className={styles.aboutImage}>
          <Image
            src="/home/about-community.png"
            alt="PINUS members gathered for a community group photo"
            fill
            sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 46vw, 654px"
            className={styles.cover}
          />
        </div>
      </section>

      <section className={styles.vision} aria-labelledby="vision-title">
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className={`${styles.visionLogo} ${styles.visionLogoLeft}`}
        />
        <div className={styles.visionCopy}>
          <p className={styles.eyebrow}>Vision</p>
          <h2 id="vision-title" className={styles.heading}>
            Our Vision
          </h2>
          <p className={styles.visionText}>{visionText}</p>
        </div>
        <img
          src="/logo-icon-pinus.svg"
          alt=""
          aria-hidden="true"
          className={`${styles.visionLogo} ${styles.visionLogoRight}`}
        />
      </section>

      <section
        className={`${styles.section} ${styles.missions}`}
        aria-labelledby="mission-title"
      >
        <div className={styles.missionIntro}>
          <p className={styles.eyebrow}>Our mission</p>
          <h2 id="mission-title" className={styles.heading}>
            What we do
          </h2>
        </div>
        {HOME_MISSIONS.map((mission, index) => (
          <article
            key={mission.title}
            className={`${styles.missionCard} ${styles[mission.tone]}`}
          >
            <span className={styles.missionNumber} aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <h3 className={styles.missionTitle}>{mission.title}</h3>
              <p className={styles.missionText}>{mission.description}</p>
            </div>
          </article>
        ))}
      </section>
      <HomeEvents />
      <OrganisationList />
    </main>
  );
}
