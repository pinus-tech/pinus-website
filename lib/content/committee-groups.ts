export const GROUP_ORDER = [
  "Executive Committee",
  "Technology",
  "Ambassadors",
  "Creative Marketing",
  "PPD",
  "Press",
  "Welfare",
] as const;

export const GROUP_LABELS: Record<string, string> = {
  "Executive Committee": "Executive Comm",
  Technology: "Tech",
  Ambassadors: "Ambass",
  "Creative Marketing": "Creative Marketing",
  PPD: "PPD",
  Press: "Press",
  Welfare: "Welfare",
};

export function slugifyAnchor(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_]/g, "");
}
