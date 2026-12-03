import { Suspense } from "react";
import { PublicPage } from "@/app/components/site/PublicPage";
import { ContentState } from "@/app/components/site/ContentState";
import EventsPage from "@/app/features/events/EventsPage";
export default function Page() {
  return (
    <PublicPage
      title="Events"
      image="/hero-event.png"
      imageAlt="PINUS events"
      wide
    >
      <Suspense fallback={<ContentState message="Loading events…" />}>
        <EventsPage />
      </Suspense>
    </PublicPage>
  );
}
