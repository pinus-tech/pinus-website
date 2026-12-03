"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import GuideList from "./GuideList";
import GuideArticle from "./GuideArticle";
import FaqSection from "./FaqSection";

export default function ResourcesPage() {
  const query = useSearchParams();
  const tab = query.get("tab") === "faq" ? "faq" : "guides";
  const type = query.get("type") === "after" ? "after" : "before";
  const guide = query.get("guide");
  return (
    <>
      <nav
        aria-label="Resource sections"
        className="mb-8 flex justify-center gap-3"
      >
        {(["guides", "faq"] as const).map((value) => (
          <Link
            key={value}
            href={`/resources?tab=${value}&type=${type}`}
            aria-current={tab === value ? "page" : undefined}
            className={`rounded-2xl border border-blue-main px-5 py-2 font-semibold ${tab === value ? "bg-blue-main text-white" : "text-blue-main hover:bg-blue-main-10"}`}
          >
            {value === "faq" ? "FAQ" : "Guides"}
          </Link>
        ))}
      </nav>
      {tab === "faq" ? (
        <FaqSection />
      ) : guide ? (
        <GuideArticle
          key={guide}
          id={guide}
          title={query.get("title") || "Guide"}
          type={type}
        />
      ) : (
        <GuideList type={type} />
      )}
    </>
  );
}
