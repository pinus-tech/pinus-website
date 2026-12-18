import { missions, vision } from "@/lib/content/homepage";
import { SectionHeading, StoryStep } from "./UnityPrimitives";
import styles from "./home.module.css";

export default function MissionSection() {
  return <section id="mission" aria-labelledby="mission-title" className={`${styles.missionSection} ${styles.sectionAnchor}`}>
    <div className={styles.container}>
      <div id="vision" className={`${styles.vision} ${styles.sectionAnchor}`}>
        <p className={styles.eyebrow}>Our vision</p><p className={styles.visionText}>{vision}</p>
      </div>
      <div className={styles.missionIntro}><SectionHeading id="mission-title" eyebrow="Our mission" title="What we do" lead="Friendship, support and opportunities to contribute." /></div>
      <ol className={styles.missionGrid}>{missions.map((mission, index) => <li key={mission.title}>
        <StoryStep number={String(index + 1).padStart(2, "0")} {...mission} />
      </li>)}</ol>
    </div>
  </section>;
}
