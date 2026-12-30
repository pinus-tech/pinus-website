import IntroductionSection from "@/app/components/home/IntroductionSection";
import MissionSection from "@/app/components/home/MissionSection";
import OrganisationsSection from "@/app/features/home/OrganisationsSection";
import EventsSection from "@/app/features/home/EventsSection";
import styles from "@/app/components/home/home.module.css";

export default function HomePage() {
  return (
    <main id="main-content" className={styles.home}>
      <IntroductionSection />
      <MissionSection />
      <OrganisationsSection />
      <EventsSection />
      {/* Additional homepage sections can be integrated here. */}
    </main>
  );
}