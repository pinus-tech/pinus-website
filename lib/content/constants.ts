export const GUIDE_CHAPTERS = [
  "Before Acceptance",
  "After Acceptance",
] as const;

export type GuideChapter = (typeof GUIDE_CHAPTERS)[number];

export const EVENT_SUBCOMS = [
  "Core Exco",
  "Creative Marketing",
  "PPD",
  "Ambassador",
  "Press",
  "Welfare",
  "Tech",
] as const;

export type EventSubcom = (typeof EVENT_SUBCOMS)[number];

export const EVENT_CATEGORIES = [
  "welfare",
  "career",
  "open-day",
  "culture",
] as const;

export type EventCategoryKey = (typeof EVENT_CATEGORIES)[number];
