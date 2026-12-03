/** Values must continue to match the Subcom select values in Notion. */
export const EVENT_CATEGORIES = [
  "All",
  "Core Exco",
  "Creative Marketing",
  "PPD",
  "Ambassador",
  "Press",
  "Welfare",
  "Tech",
] as const;
export interface PublicEvent {
  title: string;
  description: string;
  thumbnail?: string;
  subcom: string;
}
