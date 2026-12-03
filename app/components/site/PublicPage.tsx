import type { ReactNode } from "react";
import { PageHero } from "./PageHero";
import { TitleHeader } from "@/app/components/ui/title";

/** Shared subpage frame. Feature folders own their individual page bodies. */
export function PublicPage({
  title,
  image,
  imageAlt,
  children,
  wide = false,
}: {
  title: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <main id="main-content" className="min-h-screen pb-16">
      <PageHero src={image} alt={imageAlt} />
      <div
        className={`mx-auto w-full px-6 py-10 md:px-8 ${wide ? "max-w-6xl" : "max-w-4xl"}`}
      >
        <h1 className="sr-only">{title}</h1>
        <TitleHeader text={title} color="blue" className="mb-8" />
        {children}
      </div>
    </main>
  );
}
