import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import Image from "next/image";
import Link from "next/link";
import GuidesSection from "./GuidesSection";
import GuideArticle from "@/app/features/resources/GuideArticle";
import "react-notion-x/src/styles.css";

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

  if (guide) {
    return (
      <main className="min-h-screen bg-white">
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
    <main>
      {/* Banner */}
      <div className="relative h-[25vh] w-full md:h-[35vh] lg:h-[50vh]">
        <Image
          src="/hero-guides.jpeg"
          fill
          alt="Picture of hero guides"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0D112D]/50" />
      </div>

      {/* Resources Top */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-6 px-6 py-16 md:grid-cols-[1fr_280px] md:gap-x-12">
          <div className="md:col-start-1 md:row-start-1">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-red-700">
              — The PINUS Resource Hub
            </p>

            <h1 className="mt-5 text-4xl font-bold text-[#25254D]">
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
            <p className="max-w-xl text-sm leading-6 text-gray-600">
              Helpful guides from the PINUS community. Explore your options,
              prepare for what’s next, and pick up a few tips from experienced
              students.
            </p>

            <nav
              aria-label="Resources sections"
              className="mt-6 flex flex-wrap gap-3"
            >
              <a
                href="#guides"
                className="inline-flex items-center justify-center bg-gray-100 px-5 py-3 text-xs font-semibold uppercase text-[#25254D] transition-colors hover:bg-[#EDCC24]"
              >
                Explore guides
              </a>

              <a
                href="#faq"
                className="inline-flex items-center justify-center bg-gray-100 px-5 py-3 text-xs font-semibold uppercase text-[#25254D] transition-colors hover:bg-[#EDCC24]"
              >
                Read the FAQ
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Guides */}
      <GuidesSection type={type} />

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-16 md:grid-cols-[1fr_2fr] md:grid-rows-[auto_1fr] md:gap-x-16 md:gap-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-red-700">
              — 02 / FAQ
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#25254D]">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 text-sm leading-6 text-gray-600">
              Quick answers to common questions about PINUS and life at NUS.
            </p>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="item1"
            className="min-w-0 border-t border-[#25254D]/10 text-[#25254D] [&>*]:border-[#25254D]/10 md:col-start-2 md:row-start-1 md:row-span-2"
          >
            <AccordionItem value="item1">
              <AccordionTrigger className="text-left">
                What is PINUS?
              </AccordionTrigger>
              <AccordionContent>
                PINUS is a student-run organization established to support
                Indonesian students during their academic journey at the
                National University of Singapore (NUS). This organization
                fosters a sense of community, providing a home away from home
                for Indonesian students, helping them adapt to life in a
                foreign country, and facilitating academic and social
                connections.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item2">
              <AccordionTrigger className="text-left">
                How to join PINUS?
              </AccordionTrigger>
              <AccordionContent>
                We’d love to meet you! Get in touch through our{" "}
                <Link href="/contact-us" className="underline">
                  contact page
                </Link>
                , and we’ll help you find out how to join and get involved.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item3">
              <AccordionTrigger className="text-left">
                What events organized by PINUS?
              </AccordionTrigger>
              <AccordionContent>
                Our events give students opportunities to meet, connect, and
                spend time together throughout the year. Visit our{" "}
                <Link href="/events" className="underline">
                  events page
                </Link>{" "}
                to explore what we’ve been up to and find something you’d
                like to join.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item4">
              <AccordionTrigger className="text-left">
                Any religious communities within PINUS?
              </AccordionTrigger>
              <AccordionContent>
                Yes! These include ISCF (Indonesian Students&apos; Christian
                Fellowship), ICY (Indonesian Catholic Community), and
                Ukhtis &amp; Akhtis. If you’d like to learn more or connect
                with one of these communities, reach out through our{" "}
                <Link href="/contact-us" className="underline">
                  contact page
                </Link>
                , and we’ll help point you in the right direction.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="text-center md:col-start-1 md:row-start-2 md:text-left">
            <p className="text-sm font-semibold text-[#25254D]">
              Still have a question?
            </p>

            <Link
              href="/contact-us"
              className="mt-6 inline-flex bg-[#EDCC24] px-6 py-4 text-sm font-semibold uppercase text-[#25254D] transition-colors hover:bg-[#D8B91D]"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}