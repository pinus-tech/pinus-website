import Image from "next/image";
import Link from "next/link";
import { introduction } from "@/lib/content/homepage";
import { Emblem, SectionHeading } from "./UnityPrimitives";
import styles from "./home.module.css";

export default function IntroductionSection() {
  return <section id="about" aria-labelledby="home-title" className={styles.sectionAnchor}>
    <div className={styles.hero}>
      <Image src={introduction.image} alt="" fill priority sizes="100vw" className={styles.heroImage} style={{ objectPosition: introduction.imagePosition }} />
      <div className={styles.heroOverlay} />
      <div className={`${styles.container} ${styles.heroContent}`}>
        <p className={styles.eyebrow}>Perhimpunan Indonesia at NUS</p>
        <h1 id="home-title" className={styles.heroTitle}>{introduction.title}</h1>
        <p className={styles.heroLead}>{introduction.lead}</p>
        <div className={styles.actions}>
          <Link href="/events" className={styles.heroButton}>Explore our events <span aria-hidden="true">↗</span></Link>
          <Link href="/guides" className={styles.heroSecondary}>Read the guides <span aria-hidden="true">↗</span></Link>
        </div>
        <a href="#introduction" className={styles.scrollLink}>Get to know PINUS <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <div id="introduction" className={`${styles.container} ${styles.introduction} ${styles.sectionAnchor}`}>
      <SectionHeading eyebrow="About PINUS" title="About PINUS" />
      <div><p className={styles.bodyLead}>{introduction.description}</p><a href="#mission" className={styles.textLink}>What we do <span aria-hidden="true">↓</span></a></div>
      <Emblem size={180} />
    </div>
  </section>;
}
