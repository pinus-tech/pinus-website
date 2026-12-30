import Image from "next/image";
import { useId, type ReactNode } from "react";
import styles from "./home.module.css";

export function SectionHeading({ eyebrow, title, lead, number, align = "left", size = "md", level = 2, id }: {
  eyebrow?: string; title: ReactNode; lead?: ReactNode; number?: string;
  align?: "left" | "center"; size?: "md" | "lg"; level?: 1 | 2 | 3; id?: string;
}) {
  const Heading = level === 1 ? "h1" : level === 3 ? "h3" : "h2";
  return <div className={`${styles.headingGroup} ${align === "center" ? styles.center : ""}`}>
    {eyebrow && <p className={styles.eyebrow}>{number && <span>{number} / </span>}{eyebrow}</p>}
    <Heading id={id} className={size === "lg" ? styles.display : styles.heading}>{title}</Heading>
    {lead && <p className={styles.lead}>{lead}</p>}
  </div>;
}

export function StoryStep({ number, kicker, title, text, href, linkLabel = "Read more" }: {
  number: string; kicker?: string; title: string; text?: string; href?: string; linkLabel?: string;
}) {
  return <article className={styles.storyStep}>
    <span className={styles.stepNumber} aria-hidden="true">{number}</span>
    <div>{kicker && <p className={styles.eyebrow}>{kicker}</p>}<h3>{title}</h3>
      {text && <p>{text}</p>}{href && <a className={styles.textLink} href={href}>{linkLabel} <span aria-hidden="true">↗</span></a>}
    </div>
  </article>;
}

export function Stat({ value, label, note }: { value: ReactNode; label: ReactNode; note: string }) {
  return <div className={styles.stat}><p className={styles.statValue}>{value}</p><p>{label}</p><small>{note}</small></div>;
}

export function Quote({ quote, children, cite, size = "md" }: { quote?: ReactNode; children?: ReactNode; cite: string; size?: "md" | "lg" }) {
  return <figure className={`${styles.quote} ${size === "lg" ? styles.quoteLarge : ""}`}>
    <span aria-hidden="true">“</span><blockquote>{quote ?? children}</blockquote><figcaption>{cite}</figcaption>
  </figure>;
}

export function Emblem({ size = 240, text = "PERHIMPUNAN INDONESIA · NATIONAL UNIVERSITY OF SINGAPORE · ", label = "PINUS emblem" }: {
  size?: number; text?: string; label?: string;
}) {
  const circleId = `emblem-${useId().replace(/:/g, "")}`;
  return <div className={styles.emblem} role="img" aria-label={label} style={{ width: size, maxWidth: "100%" }}>
    <svg viewBox="0 0 240 240" aria-hidden="true">
      <defs><path id={circleId} d="M120,120 m-96,0 a96,96 0 1,1 192,0 a96,96 0 1,1 -192,0" /></defs>
      <circle cx="120" cy="120" r="118" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fontSize="11.5" letterSpacing="2.1" fill="currentColor"><textPath href={`#${circleId}`} textLength="598" lengthAdjust="spacing">{text}</textPath></text>
    </svg>
    <Image src="/logo-icon-pinus.svg" alt="" width={112} height={112} className={styles.emblemLogo} />
  </div>;
}
