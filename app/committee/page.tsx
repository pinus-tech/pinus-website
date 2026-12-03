import { PublicPage } from "@/app/components/site/PublicPage";
import CommitteePage from "@/app/features/committee/CommitteePage";
export default function Page() {
  return (
    <PublicPage
      title="Our Committee"
      image="/test_img2.png"
      imageAlt="PINUS Committee"
      wide
    >
      <CommitteePage />
    </PublicPage>
  );
}
