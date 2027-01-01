import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./unity-pages.module.css";

export function UnityPage({
  label,
  note,
  children,
}: {
  label: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.container}>
        <div className={styles.masthead}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{label}</span>
          </nav>
          {note ? <span className={styles.mastheadNote}>{note}</span> : null}
        </div>
        {children}
      </div>
    </main>
  );
}
