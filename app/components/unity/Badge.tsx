import type { ReactNode } from "react";
import type { Tone } from "@/lib/content/events";
import "./unity-tokens.css";

/**
 * Full class names per tone. Tailwind only generates classes it can find
 * written out in full, so these must not be built from pieces like `bg-${tone}`.
 */
const TONE_CLASSES: Record<Tone, string> = {
  red: "bg-[var(--tone-red-bg)] text-[var(--tone-red-ink)]",
  blue: "bg-[var(--tone-blue-bg)] text-[var(--tone-blue-ink)]",
  yellow: "bg-[var(--tone-yellow-bg)] text-[var(--tone-yellow-ink)]",
  neutral: "bg-[var(--tone-neutral-bg)] text-[var(--tone-neutral-ink)]",
};

/**
 * PINUS Unity Badge: an event category label.
 * One per card, one or two words. Not a button.
 *
 * @example <Badge tone="red">Welfare</Badge>
 */
export function Badge({
  tone = "blue",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[var(--radius-badge)] px-2 py-0.5 text-[13px] font-semibold leading-5 ${TONE_CLASSES[tone]}`}
    >
      {children}
    </span>
  );
}
