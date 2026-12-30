import Link from "next/link";
import { COMMITTEE_GROUP_PHOTOS, COMMITTEE_MEMBERS } from "@/lib/data/committee";
import { GROUP_ORDER, slugifyAnchor } from "@/lib/content/committee-groups";
import { COMMITTEE_TERM } from "@/lib/content/committee-presentation";
import { UnityPage } from "@/app/components/unity-pages/UnityPage";
import styles from "@/app/components/unity-pages/unity-pages.module.css";
import CommitteeGroup from "./CommitteeGroup";

export default function CommitteePage() {
  const groups = [...new Set(COMMITTEE_MEMBERS.map((member) => member.committeeGroup))];
  const ordered = [
    ...GROUP_ORDER.filter((name) => groups.includes(name)),
    ...groups.filter((name) => !(GROUP_ORDER as readonly string[]).includes(name)),
  ];
  return (
    <UnityPage label="Committee">
      <header className={styles.committeeHero}>
        <div className={styles.committeeHeroTop}>
          <div>
            <p className={styles.eyebrow}>Our people · {COMMITTEE_TERM}</p>
            <h1 className={styles.title}>Meet the<br />committee.</h1>
          </div>
          <div className={styles.committeeIntro}>
            <p>The people behind PINUS. We bring our community together through shared experiences, new friendships, and a little piece of home at NUS.</p>
            <a href="#committee-directory" className={styles.textLink}>Explore the teams <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <dl className={styles.committeeStats} aria-label="The committee at a glance">
          <div className={styles.committeeStat}>
            <dt>Committee members</dt>
            <dd className={styles.committeeStatValue}>{COMMITTEE_MEMBERS.length}</dd>
            <dd className={styles.committeeStatDescription}>The people making it happen, from our {COMMITTEE_TERM} committee.</dd>
          </div>
          <div className={styles.committeeStat}>
            <dt>Teams</dt>
            <dd className={styles.committeeStatValue}>{ordered.length}</dd>
            <dd className={styles.committeeStatDescription}>Different roles, shared purpose. Every team brings something to PINUS.</dd>
          </div>
          <div className={styles.committeeStat}>
            <dt>PINUS community</dt>
            <dd className={styles.committeeStatValue}>1</dd>
            <dd className={styles.committeeStatDescription}>A home away from home for Indonesian students at NUS.</dd>
          </div>
        </dl>
      </header>
      <section id="committee-directory" className={styles.directory} aria-labelledby="teams-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>Committee directory</p><h2 id="teams-title">Find your team</h2></div>
        </div>
        <nav aria-label="Committee groups" className={styles.teamNavigation}>
          {ordered.map((name) => (
            <Link key={name} href={`#${slugifyAnchor(name)}`} className={styles.teamLink}>
              <span>{name === "Technology" ? "Tech" : name}</span>
              <span className={styles.teamCount}>{COMMITTEE_MEMBERS.filter((member) => member.committeeGroup === name).length}<span className={styles.srOnly}> members</span></span>
            </Link>
          ))}
        </nav>
        {ordered.map((name) => (
          <CommitteeGroup key={name} name={name}
            photo={COMMITTEE_GROUP_PHOTOS[name]}
            members={COMMITTEE_MEMBERS.filter((member) => member.committeeGroup === name)} />
        ))}
      </section>
    </UnityPage>
  );
}
