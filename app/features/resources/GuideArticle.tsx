"use client";
import { useEffect, useMemo } from "react";
import Link from "next/link";
import { NotionRenderer } from "react-notion-x";
import type { ExtendedRecordMap } from "notion-types";
import { usePublicData } from "@/lib/public-site/use-public-data";
import { prepareNotionRecordMap } from "@/lib/prepare-notion-record-map";
import { ContentState } from "@/app/components/site/ContentState";
import { guideHref } from "@/lib/public-site/resources";

const HiddenCollection = () => null;

/** Article selection is a query parameter: Resources remains one page route. */
export default function GuideArticle({
  id,
  title,
  type,
}: {
  id: string;
  title: string;
  type: "before" | "after";
}) {
  const { data, loading, error, retry } = usePublicData<ExtendedRecordMap>(
    `/api/guides-page?id=${encodeURIComponent(id)}`,
  );
  const recordMap = useMemo(
    () => (data?.block ? prepareNotionRecordMap(data) : null),
    [data],
  );
  useEffect(() => {
    if (!recordMap) return;
    const scrollToSection = () => {
      let hash = window.location.hash.slice(1);
      try {
        hash = decodeURIComponent(hash);
      } catch {
        return;
      }
      if (hash)
        document.getElementById(hash)?.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(scrollToSection);
    window.addEventListener("hashchange", scrollToSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToSection);
    };
  }, [recordMap]);
  return (
    <section aria-label={title} className="[&_[id]]:scroll-mt-24">
      <Link
        href={`/resources?tab=guides&type=${type}`}
        className="mb-6 inline-block text-blue-main underline"
      >
        Back to guides
      </Link>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      {loading ? (
        <ContentState message="Loading guide…" />
      ) : error || !recordMap ? (
        <ContentState
          error
          message={error || "This guide is unavailable."}
          onRetry={retry}
        />
      ) : (
        <NotionRenderer
          recordMap={recordMap}
          fullPage={false}
          components={{ Collection: HiddenCollection }}
          mapPageUrl={(pageId) => guideHref(pageId, "Guide", type)}
        />
      )}
    </section>
  );
}
