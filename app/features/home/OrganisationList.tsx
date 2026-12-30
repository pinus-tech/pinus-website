import Image from "next/image";
import { AD_HOC_ORGANISATIONS } from "@/lib/content/home";
import styles from "./home.module.css";

export default function OrganisationList() {
  return (
    <section
      className={`${styles.section} ${styles.organisations}`}
      aria-labelledby="organisations-title"
    >
      <div className={styles.organisationHeader}>
        <p className={styles.eyebrow}>Organizations</p>
        <h2 id="organisations-title" className={styles.heading}>
          Our Ad Hoc Organizations
        </h2>
      </div>
      <div className={styles.organisationGrid}>
        {AD_HOC_ORGANISATIONS.map((organisation) => (
          <article key={organisation.name}>
            <div className={styles.organisationImage}>
              <Image
                src={organisation.image}
                fill
                sizes="(max-width: 900px) 420px, (max-width: 1440px) 27vw, 380px"
                alt={organisation.name}
                className={styles.cover}
              />
            </div>
            <h3 className={styles.organisationName}>
              {organisation.name}
            </h3>
            <p className={styles.organisationDescription}>
              {organisation.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
