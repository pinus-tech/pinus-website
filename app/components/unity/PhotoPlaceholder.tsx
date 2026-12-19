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
export function PhotoPlaceholder({
  caption,
  seed = 0,
}: {
  caption?: string;
  /** Rotates the pattern so neighbouring cards look different. */
  seed?: number;
}) {
  const rotation = [0, 120, 240][seed % 3];
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[var(--media-bg)]"
    >
      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <g
          transform={`rotate(${rotation} 100 100)`}
          fill="none"
          strokeWidth="16"
        >
          {/* Three arcs in the logo colours, with gaps between them. */}
          <path d="M100 30 A70 70 0 0 1 166 76" stroke="var(--brand-red)" />
          <path d="M162 132 A70 70 0 0 1 60 157" stroke="var(--brand-blue)" />
          <path d="M42 140 A70 70 0 0 1 64 40" stroke="var(--brand-yellow)" />
        </g>
        <g transform={`rotate(${rotation} 100 100)`} fill="var(--media-dot)">
          <circle cx="166" cy="76" r="13" />
          <circle cx="42" cy="140" r="13" />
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
