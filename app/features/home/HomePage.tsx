import { ReactNode } from "react";
import styles from "@/app/styles.module.css";
import { aboutUsText, visionText, missionsPoints } from "@/lib/content/home";
import { PageHero } from "@/app/components/site/PageHero";
import OrganisationList from "./OrganisationList";

function GradientWrapper({ children }: { children: ReactNode }) {
  return (
    <div className={styles.redGradient}>
      <div className={styles.amberGradient}>
        <div className={styles.blueGradient}>{children}</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <GradientWrapper>
      <main id="main-content">
        <h1 className="sr-only">Perhimpunan Indonesia NUS</h1>
        <PageHero
          src="/hero-main.png"
          alt="PINUS community"
          home
          overlayClassName={styles.coverImageGradient}
        />
        <div className="flex flex-col max-w-screen-sm mx-auto pt-2 pb-20 px-6 w-full items-center justify-center gap-20 md:max-w-screen-lg md:pt-14 md:px-10 md:gap-20">
          {/* About Us */}
          <div className="flex flex-col pt-20 items-center gap-5">
            <h2 className="text-3xl md:text-4xl font-bold text-[#222E89]">
              About Us
            </h2>
            <p className="font-bold text-justify text-md text-[#222E89] md:text-lg">
              {aboutUsText}
            </p>
          </div>

          {/* Vision */}
          <div className="flex flex-col gap-5">
            <h2 className="text-3xl md:text-4xl font-bold text-[#8A1010]">
              Vision
            </h2>
            <p className="font-bold text-justify text-md text-[#832626] md:text-lg">
              {visionText}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="text-3xl md:text-4xl font-bold text-[#AC8228]">
              Mission
            </h2>
            {missionsPoints.map((text, idx) => (
              <p
                key={idx}
                className="font-bold text-justify text-md text-[#8B6C19] md:text-lg"
              >
                {text}
              </p>
            ))}
          </div>

          <OrganisationList />
        </div>
      </main>
    </GradientWrapper>
  );
}
