"use client";

export const runtime = "edge";

import { useRef, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { TitleHeader } from "../components/ui/title";
import { Button } from "../components/ui/button";
import { BlurFade } from "../components/ui/blur-fade";
import { EventCard } from "../components/unity/EventCard";
import type { Tone } from "@/lib/content/events";
import { Skeleton } from "../components/ui/skeleton";
import Image from "next/image";

interface PINUSEvent {
  title: string;
  description: string;
  thumbnail?: string; // Thumbnail is optional
  subcom: string;
}

const SUBCOM_TONES: Record<string, Tone> = {
  Welfare: "red",
  Tech: "blue",
  PPD: "blue",
  "Core Exco": "blue",
  Ambassador: "yellow",
  "Creative Marketing": "yellow",
  Press: "neutral",
};

const BLUR_FADE_DELAY = 0.04;
const categories = [
  "All",
  "Core Exco",
  "Creative Marketing",
  "PPD",
  "Ambassador",
  "Press",
  "Welfare",
  "Tech",
];

async function getEvents(category: string): Promise<PINUSEvent[]> {
  const url =
    category === "All"
      ? `/api/events/`
      : `/api/events?subcomm=${encodeURIComponent(category)}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Failed to fetch events");
  }
  return res.json();
}

function EventsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryType = searchParams.get("type") || "All";

  const [selected, setSelected] = useState<(typeof categories)[number]>(
    categories.includes(queryType) ? queryType : "All"
  );
  const [events, setEvents] = useState<PINUSEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const eventsData = await getEvents(selected);
        setEvents(eventsData);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [selected]);

  useEffect(() => {
    if (queryType !== selected) {
      router.replace(`?type=${selected}`, { scroll: false });
    }
  }, [selected, queryType, router]);

  const handleToggle = (category: string) => {
    setSelected(category);
  };

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setTimeout(() => {
      if (buttonRefs.current[0]) {
        buttonRefs.current[0].scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    }, 300); // Slight delay to ensure render is complete
  }, []);

  return (
    <>
      {/* Buttons */}
      <div className="w-full flex justify-center mx-auto">
        <BlurFade
          delay={BLUR_FADE_DELAY * 1.5}
          className="my-8 mx-auto flex justify-center items-center"
          inView
        >
          <div className="flex overflow-x-auto w-full md:max-w-5xl max-w-xs justify-start px-4 gap-4 items-center pb-2">
            {categories.map((cat, index) => (
              <section key={index} className="flex-shrink-0">
                <span>
                  <Button
                    rounding="2xl"
                    className={selected === cat ? "font-semibold" : ""}
                    outline={selected !== cat}
                    onClick={() => handleToggle(cat)}
                  >
                    {cat}
                  </Button>
                </span>
              </section>
            ))}
          </div>
        </BlurFade>
      </div>

      {/* Event Cards */}
      {loading ? (
        <div className="w-full">
          <div className="grid grid-cols-1 gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <BlurFade
                delay={BLUR_FADE_DELAY * (index + 1.5)}
                key={index}
                className="flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-card,4px)] border border-[#e5e5e5] bg-white"
                inView
              >
                <Skeleton className="aspect-[16/10] w-full rounded-none" />
                <div className="p-6">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="mt-4 h-6 w-3/4" />
                  <Skeleton className="mt-2 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-2/3" />
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      ) : events.length === 0 ||
        (selected != "All" && events[0].subcom != selected) ? (
        <BlurFade delay={BLUR_FADE_DELAY * 1} inView>
          <div className="text-center text-gray-500">No events found.</div>
        </BlurFade>
      ) : (
        <div className="grid grid-cols-1 gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => {
            const hasImage = Boolean(
              event.thumbnail && event.thumbnail !== "No Image"
            );
            const category =
              event.subcom && event.subcom !== "No Subcom"
                ? event.subcom
                : undefined;
            const description =
              event.description && event.description !== "No Description"
                ? event.description
                : undefined;

            return (
              <BlurFade
                delay={BLUR_FADE_DELAY * (index + 1.5)}
                inView
                key={`${event.title}-${index}`}
                className="h-full"
              >
                <EventCard
                  title={event.title}
                  description={description}
                  category={category}
                  tone={category ? SUBCOM_TONES[category] ?? "neutral" : "neutral"}
                  image={hasImage ? event.thumbnail : undefined}
                  imageAlt={event.title}
                  seed={index}
                />
              </BlurFade>
            );
          })}
        </div>
      )}
    </>
  );
}

export default function Events() {
  return (
    <div className="flex flex-col gap-8 items-center min-h-screen">
      <div className="w-full relative h-[25vh] md:h-[35vh] lg:h-[50vh]">
        <Image
          src="/hero-event.png"
          fill
          objectFit="cover"
          alt="Picture of hero event"
          className="w-full h-full top-0 left-0 object-cover"
        />
      </div> 

      <div className="w-full max-w-[1200px] px-4 py-4 md:px-8 md:py-10">
        <BlurFade key="header" delay={BLUR_FADE_DELAY} inView>
          <TitleHeader text="Events" color="blue" />
        </BlurFade>
        <EventsContent />
      </div>
    </div>
  );
}
