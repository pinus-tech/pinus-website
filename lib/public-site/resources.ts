export type Guide = {
  id: string;
  title: string;
  description: string;
  chapter: string;
  order: number;
};
type RichText = { plain_text?: string; text?: { content?: string } };
interface NotionGuide {
  id: string;
  properties?: {
    Name?: { title?: RichText[] };
    Description?: { rich_text?: RichText[] };
    Chapter?: { select?: { name?: string } | null };
    Order?: { number?: number | null };
  };
}

/** Keep Notion's property names out of presentation components. */
export function normalizeGuides(rows: NotionGuide[]): Guide[] {
  const text = (parts: RichText[] = []) =>
    parts.map((p) => p.plain_text ?? p.text?.content ?? "").join("");
  return rows
    .map((row) => ({
      id: row.id,
      title: text(row.properties?.Name?.title) || "Untitled guide",
      description: text(row.properties?.Description?.rich_text),
      chapter: row.properties?.Chapter?.select?.name ?? "",
      order: row.properties?.Order?.number ?? Number.MAX_SAFE_INTEGER,
    }))
    .sort((a, b) => a.order - b.order);
}

/** Existing descriptions may encode a deep link as 'Title—blockId'. */
export function splitGuideDescriptionLine(line: string) {
  const trimmed = line.trim();
  for (const separator of ["—", "–"]) {
    const index = trimmed.indexOf(separator);
    if (index !== -1)
      return {
        label: trimmed.slice(0, index).trim(),
        blockId: trimmed.slice(index + 1).trim(),
      };
  }
  const index = trimmed.indexOf("-");
  if (index > 0 && !trimmed.slice(index + 1).includes("-")) {
    return {
      label: trimmed.slice(0, index).trim(),
      blockId: trimmed.slice(index + 1).trim(),
    };
  }
  return { label: trimmed, blockId: "" };
}

export function guideHref(
  id: string,
  title: string,
  type: string,
  blockId = "",
) {
  const query = new URLSearchParams({ tab: "guides", type, guide: id, title });
  return `/resources?${query.toString()}${blockId ? `#${encodeURIComponent(blockId)}` : ""}`;
}
