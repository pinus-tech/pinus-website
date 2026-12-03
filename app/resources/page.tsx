import { Suspense } from "react";
import { PublicPage } from "@/app/components/site/PublicPage";
import { ContentState } from "@/app/components/site/ContentState";
import ResourcesPage from "@/app/features/resources/ResourcesPage";
import "react-notion-x/src/styles.css";

export default function Page() {
  return (
    <PublicPage
      title="Resources"
      image="/hero-guides.jpeg"
      imageAlt="PINUS student resources"
    >
      <Suspense fallback={<ContentState message="Loading resources…" />}>
        <ResourcesPage />
      </Suspense>
    </PublicPage>
  );
}
