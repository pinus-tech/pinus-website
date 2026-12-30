import { Sparkle } from "lucide-react";
import "./unity-tokens.css";

/**
 * Brand placeholder shown when a card has no photo yet (PINUS Unity: Media
 * without `src`). The caption names the photo that is needed.
 *
 * Person 1 owns the shared Media component; swap this for Media when it lands.
 * The whole placeholder is hidden from screen readers: there is no photo to
 * describe, and the caption is a note for the team, not content.
 */
const VARIANTS = [
  // Off-center top-right (red left arc, navy bottom arc)
  { tx: 248, ty: 38, rotate: -48 },
  // Off-center bottom-left (red top arc, yellow right arc, navy peeking left)
  { tx: 82, ty: 138, rotate: 18 },
  // Off-center bottom-right (navy top arc, yellow left arc, red peeking right)
  { tx: 236, ty: 174, rotate: 138 },
] as const;

export function PhotoPlaceholder({
  caption,
  seed = 0,
}: {
  caption?: string;
  /** Selects an off-center crop so neighbouring cards look different. */
  seed?: number;
}) {
  const { tx, ty, rotate } = VARIANTS[seed % VARIANTS.length];
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[var(--media-bg)]"
    >
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <g transform={`translate(${tx} ${ty}) rotate(${rotate})`}>
          <g fill="none" strokeWidth="22">
            {/* Three arcs in the logo colours, with gaps between them. */}
            <path d="M -73.5 -61.7 A 96 96 0 0 1 77.7 -56.4" stroke="var(--brand-red)" />
            <path d="M 90.2 -32.8 A 96 96 0 0 1 10.0 95.5" stroke="var(--brand-yellow)" />
            <path d="M -16.7 94.5 A 96 96 0 0 1 -87.7 -39.0" stroke="var(--brand-blue)" />
          </g>
          <g fill="var(--media-dot)">
            <circle cx="-55.1" cy="-78.6" r="18" />
            <circle cx="83.1" cy="48.0" r="18" />
            <circle cx="-67.9" cy="67.9" r="18" />
          </g>
        </g>
      </svg>
      {caption ? (
        <span className="absolute bottom-3 left-3 right-3 inline-flex w-fit max-w-[calc(100%-24px)] items-center gap-1.5 rounded-[var(--radius-badge)] bg-[var(--surface)] px-2 py-1 text-[13px] leading-5 text-[var(--ink)]">
          <Sparkle size={16} strokeWidth={1.5} aria-hidden="true" />
          <span className="truncate">{caption}</span>
        </span>
      ) : null}
    </div>
  );
}
