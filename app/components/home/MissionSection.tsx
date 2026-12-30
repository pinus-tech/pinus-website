import { Award, Compass, Globe, HeartHandshake, Users } from "lucide-react";
import { missions, vision } from "@/lib/content/homepage";
import styles from "./home.module.css";

const MISSION_ICONS = [Users, Compass, Award, HeartHandshake, Globe] as const;

export default function MissionSection() {
  return <section id="mission" aria-labelledby="mission-title" className={`${styles.missionSection} ${styles.sectionAnchor}`}>
    <div className={styles.container}>
      <div id="vision" className={`${styles.vision} ${styles.sectionAnchor}`}>
        <h2 className={styles.heading}>Our Vision</h2>
        <p className={styles.visionText}>{vision}</p>
      </div>
      <div className={styles.missionIntro}>
        <h2 id="mission-title" className={styles.heading}>Our Mission</h2>
        <p className={styles.lead}>Friendship, support, and opportunities to contribute.</p>
      </div>
      <ol className={styles.missionGrid}>{missions.map((mission, index) => {
        const Icon = MISSION_ICONS[index] ?? Users;
        return <li key={mission.title}>
          <article className={styles.missionCard}>
            <span className={styles.missionIcon} aria-hidden="true">
              <Icon size={20} strokeWidth={1.8} />
            </span>
            <div>
              <h3>{mission.title}</h3>
              <p>{mission.text}</p>
            </div>
          </article>
        </li>;
      })}</ol>
    </div>
  </section>;
}
