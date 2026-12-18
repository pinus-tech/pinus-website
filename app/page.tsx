import IntroductionSection from "./components/home/IntroductionSection";
import MissionSection from "./components/home/MissionSection";
import GallerySection from "./components/home/GallerySection";
import ExistingOrganisationsSection from "./components/home/ExistingOrganisationsSection";
import styles from "./components/home/home.module.css";

export default function Home() {
  return (
    <main id="main-content" className={styles.home}>
      <IntroductionSection />
      <MissionSection />
      <ExistingOrganisationsSection />
      {/* Integration: insert Dilbert's EventsSection here, before Gallery. */}
      <GallerySection />
      {/* Integration: Ryan's optional GetToKnow, FAQ and GetInvolved follow. */}
    </main>
  );
}
