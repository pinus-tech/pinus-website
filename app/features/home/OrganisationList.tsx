import Image from "next/image";
import { AD_HOC_ORGANISATIONS } from "@/lib/content/home";
import { homeStyles } from "./home-styles";
import { cn } from "@/app/components/lib/utils";

export default function OrganisationList() {
  return (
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
  );
}
