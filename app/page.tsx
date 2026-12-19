import IntroductionSection from "./components/home/IntroductionSection";
import MissionSection from "./components/home/MissionSection";
import OrganisationsSection from "./features/home/OrganisationsSection";
import EventsSection from "./features/home/EventsSection";
import styles from "./components/home/home.module.css";

export const revalidate = 3600;

export default function Home() {
  return (
    <main id="main-content" className={styles.home}>
      <IntroductionSection />
      <MissionSection />
      <OrganisationsSection />
      <EventsSection />
      {/* Integration: Ryan's optional GetToKnow, FAQ and GetInvolved follow. */}
    </main>
  );
}
