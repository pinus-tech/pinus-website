import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import GuidesSection from "./GuidesSection";
import GuideArticle from "@/app/features/resources/GuideArticle";
import { FAQ_ITEMS } from "@/lib/content/faq";
import "react-notion-x/src/styles.css";
import { ArrowRight } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
});

type ResourcesPageProps = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

export default async function ResourcesPage({
  searchParams,
}: ResourcesPageProps) {
  const query = await searchParams;

  const type = query.type === "after" ? "after" : "before";
  const guide = typeof query.guide === "string" ? query.guide : "";
  const title =
    typeof query.title === "string" && query.title.trim()
      ? query.title
      : "Guide";

  const mainClassName = [
    jakarta.className,
    "min-h-screen bg-pn-bg text-pn-ink",
    "[&_a:focus-visible]:[outline:3px_solid_var(--pn-focus-ring)]",
    "[&_a:focus-visible]:outline-offset-4",
    "motion-reduce:[&_a]:transition-none",
  ].join(" ");

  if (guide) {
    return (
      <main id="main-content" className={mainClassName}>
        <div className="mx-auto max-w-6xl px-6 py-12">
          <GuideArticle
            key={guide}
            id={guide}
            title={title}
            type={type}
          />
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className={mainClassName}>
      {/* Banner */}
      <div className="relative h-[25vh] w-full md:h-[35vh] lg:h-[50vh]">
        <Image
          src="/hero-guides.jpeg"
          fill
          sizes="100vw"
          alt="PINUS students gathered together"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-pn-overlay"
        />
      </div>

      {/* Resources introduction */}
      <section className="bg-pn-bg">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-6 px-6 py-16 md:grid-cols-[1fr_280px] md:gap-x-12">
          <div className="md:col-start-1 md:row-start-1">
            <h1 className="mt-5 text-[length:clamp(36px,_3.89vw,_56px)] font-bold leading-[1.1072] tracking-[-0.025em] text-pn-ink-heading">
              Resources
            </h1>
          </div>

          <div className="hidden md:col-start-2 md:row-start-1 md:row-span-2 md:flex md:items-center md:justify-center">
            <Image
              src="/resources_logo.svg"
              alt=""
              width={240}
              height={240}
              className="h-auto w-[240px] -translate-x-16"
            />
          </div>

          <div className="md:col-start-1 md:row-start-2">
            <p className="max-w-xl -translate-y-[10px] text-[18px] leading-[30px] text-pn-ink-muted home-stack:text-[16px] home-stack:leading-[28px]">
              Helpful guides from the PINUS community. Explore your options,
              prepare for what’s next, and pick up a few tips from experienced
              students.
            </p>

            <nav
              aria-label="Resources sections"
              className="mt-3 flex flex-wrap gap-4 home-phone:flex-col home-phone:items-start"
            >
              <Link
                href="#guides"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border-2 border-pn-brand-red bg-pn-brand-red px-4 py-2 text-[18px] leading-[26px] text-pn-on-accent transition-colors hover:border-pn-accent-hover hover:bg-pn-accent-hover home-stack:text-[16px] home-stack:leading-[24px]"
              >
                Explore guides
                <ArrowRight
                  size={22}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>

              <Link
                href="#faq"
                className="inline-flex items-center justify-center gap-2 rounded-[4px] border-2 border-pn-brand-red px-4 py-2 text-[18px] leading-[26px] text-pn-brand-red transition-colors hover:bg-pn-hover-tint home-stack:text-[16px] home-stack:leading-[24px]"
              >
                Read the FAQ
                <ArrowRight
                  size={22}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="shrink-0"
                />
              </Link>
            </nav>
          </div>
        </div>
      </section>

      {/* Guides */}
      <GuidesSection type={type} />

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-pn-bg">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-6 py-16 md:grid-cols-[1fr_2fr] md:gap-x-16">
          <div>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-pn-ink-heading">
              Frequently Asked Questions
            </h2>

            <p className="text-[18px] leading-[30px] text-pn-ink-muted home-stack:text-[16px] home-stack:leading-[28px] translate-y-4">
              Quick answers to common questions about PINUS and life at NUS.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue={FAQ_ITEMS[0]?.question}
            className="min-w-0 border-t border-pn-line text-pn-ink-heading [&>*]:border-pn-line"
          >
            {FAQ_ITEMS.map((item) => {
              const link = item.link;
              const linkIndex = link
                ? item.answer.indexOf(link.text)
                : -1;

              return (
                <AccordionItem
                  key={item.question}
                  value={item.question}
                >
                  <AccordionTrigger className="text-left">
                    {item.question}
                  </AccordionTrigger>

                  <AccordionContent className="text-[18px] leading-[30px] text-pn-ink-muted home-stack:text-[16px] home-stack:leading-[28px]">
                    {link && linkIndex !== -1 ? (
                      <>
                        {item.answer.slice(0, linkIndex)}
                        <Link
                          href={link.href}
                          className="text-pn-link underline hover:text-pn-link-hover"
                        >
                          {link.text}
                        </Link>
                        {item.answer.slice(
                          linkIndex + link.text.length
                        )}
                      </>
                    ) : (
                      item.answer
                    )}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </section>
    </main>
  );
}