"use client";

import Link from "next/link";
import { usePublicData } from "@/lib/public-site/use-public-data";
import { ContentState } from "@/app/components/site/ContentState";
import MarkdownArticle from "@/app/components/ui/MarkdownArticle";

interface GuideDetailResponse {
  id: string;
  slug: string;
  title: string;
  chapter: string;
  content: string;
}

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
  const { data, loading, error, retry } = usePublicData<GuideDetailResponse>(
    `/api/guides-page?id=${encodeURIComponent(id)}`
  );

  const heading = data?.title || title;

  return (
    <section aria-label={heading} className="[&_[id]]:scroll-mt-24">
      <Link
        href={`/resources?tab=guides&type=${type}`}
        className="mb-6 inline-block text-blue-main underline"
      >
        ← Back to guides
      </Link>
      <h2 className="mb-6 text-3xl font-bold text-[#25254D]">{heading}</h2>
      {loading ? (
        <ContentState message="Loading guide…" />
      ) : error || !data ? (
        <ContentState
          error
          message={error || "This guide is unavailable."}
          onRetry={retry}
        />
      ) : (
        <article className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          {data.content.trim() ? (
            <MarkdownArticle content={data.content} />
          ) : (
            <p className="text-sm text-gray-500">
              No content has been added to this guide yet.
            </p>
          )}
        </article>
      )}
    </section>
  );
}
