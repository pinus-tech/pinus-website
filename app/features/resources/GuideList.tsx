"use client";
import Link from "next/link";
import { BlurFade } from "@/app/components/ui/blur-fade";
import {
  GuideCard,
  GuideCardBody,
  GuideCardDecoration,
  GuideCardText,
  GuideCardTitle,
} from "@/app/components/ui/guide-card";
import { ContentState } from "@/app/components/site/ContentState";
import { usePublicData } from "@/lib/public-site/use-public-data";
import { guideHref } from "@/lib/public-site/resources";

interface GuideSummary {
  id: string;
  slug: string;
  title: string;
  chapter: string;
  order: number;
  sections: { label: string; anchorId: string }[];
}

export default function GuideList({ type }: { type: "before" | "after" }) {
  const { data, loading, error, retry } =
    usePublicData<GuideSummary[]>("/api/guides");
  const chapter = type === "before" ? "Before Acceptance" : "After Acceptance";
  const guides = (Array.isArray(data) ? data : []).filter(
    (guide) => guide.chapter === chapter
  );

  return (
    <>
      <nav
        aria-label="Guide categories"
        className="mb-8 flex flex-wrap justify-center gap-3"
      >
        {(["before", "after"] as const).map((value) => (
          <Link
            key={value}
            href={`/resources?tab=guides&type=${value}`}
            aria-current={type === value ? "page" : undefined}
            className={`rounded-2xl border border-blue-main px-4 py-2 ${
              type === value
                ? "bg-blue-main font-semibold text-white"
                : "text-blue-main hover:bg-blue-main-10"
            }`}
          >
            {value === "before" ? "Before Acceptance" : "After Acceptance"}
          </Link>
        ))}
      </nav>
      <h2 className="mb-8 text-center text-xl font-semibold">{chapter}</h2>
      {loading ? (
        <ContentState message="Loading guides…" />
      ) : error ? (
        <ContentState error message={error} onRetry={retry} />
      ) : guides.length === 0 ? (
        <ContentState message="No guides available for this category." />
      ) : (
        <div className="space-y-6">
          {guides.map((guide, index) => (
            <BlurFade key={guide.id} delay={0.02 * index} inView>
              <GuideCard>
                <GuideCardDecoration
                  color={type === "before" ? "blue" : "red"}
                  width={4}
                  height={70}
                />
                <GuideCardBody>
                  <GuideCardTitle>
                    <Link
                      href={guideHref(guide.slug, guide.title, type)}
                      className="hover:underline"
                    >
                      {guide.title}
                    </Link>
                  </GuideCardTitle>
                  <GuideCardText>
                    {guide.sections && guide.sections.length > 0 ? (
                      guide.sections.map((section, i) => (
                        <Link
                          key={`${section.anchorId}-${i}`}
                          href={guideHref(
                            guide.slug,
                            guide.title,
                            type,
                            section.anchorId
                          )}
                          className="italic hover:underline"
                        >
                          {section.label}
                        </Link>
                      ))
                    ) : (
                      <p>No sections listed yet.</p>
                    )}
                  </GuideCardText>
                </GuideCardBody>
              </GuideCard>
            </BlurFade>
          ))}
        </div>
      )}
    </>
  );
}
