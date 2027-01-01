"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import EventsManager from "./content/EventsManager";
import GuidesManager from "./content/GuidesManager";

const TABS = [
  { key: "events", label: "Events" },
  { key: "guides", label: "Guides" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function isTabKey(v: string | null): v is TabKey {
  return TABS.some((t) => t.key === v);
}

export default function AdminContentPanel() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const activeTab: TabKey = isTabKey(tabParam) ? tabParam : "events";

  const setTab = (tab: TabKey) => {
    router.replace(`/admin/content?tab=${tab}`, { scroll: false });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Content Manager
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create, edit, publish, and organize Events and Guides stored in MongoDB.
        </p>
      </div>

      <div className="mb-6 flex gap-1.5 overflow-x-auto border-b border-slate-200 pb-3 no-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setTab(tab.key)}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-blue-main text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div>
        {activeTab === "events" ? <EventsManager /> : null}
        {activeTab === "guides" ? <GuidesManager /> : null}
      </div>
    </div>
  );
}
