import Image from "next/image";
import Link from "next/link";
import { introduction } from "@/lib/content/homepage";
import styles from "./home.module.css";

export default function IntroductionSection() {
  return <section id="about" aria-labelledby="home-title" className={styles.sectionAnchor}>
    <div className={styles.hero}>
      <Image src={introduction.image} alt="" fill priority sizes="100vw" className={styles.heroImage} style={{ objectPosition: introduction.imagePosition }} />
      <div className={styles.heroOverlay} />
      <div className={`${styles.container} ${styles.heroContent}`}>
        <div className={styles.heroMain}>
          <h1 id="home-title" className={styles.heroTitle}>{introduction.title}</h1>
          <p className={styles.heroLead}>{introduction.lead}</p>
          <div className={styles.actions}>
            <Link href="/events" className={styles.heroButton}>Explore our events</Link>
            <Link href="/guides" className={styles.heroSecondary}>Read the guides</Link>
          </div>
        </div>
        <div className={styles.scrollPrompt}>
          <a href="#introduction" className={styles.scrollLink}>
            <span>Get to know PINUS</span>
            <svg className={styles.scrollChevron} viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    <div id="introduction" className={`${styles.container} ${styles.introduction} ${styles.sectionAnchor}`}>
      <div className={styles.aboutMedia}>
        <Image
          src={introduction.aboutImage}
          alt={introduction.aboutImageAlt}
          fill
          sizes="(max-width: 959px) calc(100vw - 32px), (max-width: 1264px) calc((100vw - 120px) / 2), 572px"
          className={styles.aboutImage}
        />
      </div>
      <div className={styles.aboutContent}>
        <h2 className={styles.heading}>About PINUS</h2>
        <p className={styles.bodyLead}>{introduction.description}</p>
        <div className={styles.aboutLinks}>
          <a href="#mission" className={styles.aboutPrimaryLink}>What we do <span aria-hidden="true">↓</span></a>
          <Link href="/committee" className={styles.aboutSecondaryLink}>Meet the committee <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </div>
  </section>;
}
