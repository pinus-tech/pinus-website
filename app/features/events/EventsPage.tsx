"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/app/components/ui/button";
import { BlurFade } from "@/app/components/ui/blur-fade";
import { Skeleton } from "@/app/components/ui/skeleton";
import { EventCard } from "@/app/components/unity/EventCard";
import type { Tone } from "@/lib/content/events";
import { EVENT_SUBCOMS } from "@/lib/content/constants";

interface PINUSEvent {
  id?: string;
  title: string;
  description: string;
  thumbnail?: string;
  subcom: string;
  when?: string;
  imageCredit?: string;
  href?: string;
  signupUrl?: string;
  signupCloses?: string;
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

const CATEGORIES = ["All", ...EVENT_SUBCOMS];
const BLUR_FADE_DELAY = 0.04;

function isSignupStillOpen(signupUrl?: string, signupCloses?: string): boolean {
  if (!signupUrl) return false;
  if (!signupCloses) return true;
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Singapore",
  }).format(new Date());
  return today <= signupCloses;
}

export default function EventsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const queryType = searchParams.get("type") || "All";
  const selected = CATEGORIES.includes(queryType) ? queryType : "All";

  const [events, setEvents] = useState<PINUSEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEvents() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/events", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load events. Please try again.");
        }

        const data: PINUSEvent[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("The events response was invalid.");
        }

        if (!controller.signal.aborted) {
          setEvents(data);
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Failed to load events. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadEvents();

    return () => controller.abort();
  }, [retryCount]);

  function selectCategory(category: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (category === "All") {
      params.delete("type");
    } else {
      params.set("type", category);
    }

    const query = params.toString();

    router.push(query ? `/events?${query}` : "/events", {
      scroll: false,
    });
  }

  const filteredEvents =
    selected === "All"
      ? events
      : events.filter((event) => event.subcom === selected);

  return (
    <>
      <div className="mx-auto my-8 w-full max-w-5xl">
        <div
          role="group"
          aria-label="Filter events by committee"
          className="flex items-center gap-4 overflow-x-auto px-4 pb-2"
        >
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              rounding="2xl"
              className={`shrink-0 ${
                selected === category ? "font-semibold" : ""
              }`}
              outline={selected !== category}
              aria-pressed={selected === category}
              onClick={() => selectCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {loading ? (
        <div role="status" aria-label="Loading events">
          <span className="sr-only">Loading events…</span>

          <div
            aria-hidden="true"
            className="grid grid-cols-1 gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[var(--radius-card,4px)] border border-[#e5e5e5] bg-white"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-none" />

                <div className="p-6">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="mt-4 h-6 w-3/4" />
                  <Skeleton className="mt-2 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : error ? (
        <div className="space-y-4 py-8 text-center">
          <p role="alert" className="text-red-600">
            {error}
          </p>

          <Button onClick={() => setRetryCount((count) => count + 1)}>
            Try again
          </Button>
        </div>
      ) : filteredEvents.length === 0 ? (
        <p role="status" className="py-8 text-center text-gray-500">
          No events found.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 min-[720px]:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, index) => {
            const category =
              event.subcom && event.subcom !== "No Subcom"
                ? event.subcom
                : undefined;

            const description =
              event.description && event.description !== "No Description"
                ? event.description
                : undefined;

            const image =
              event.thumbnail && event.thumbnail !== "No Image"
                ? event.thumbnail
                : undefined;

            const signupOpen = isSignupStillOpen(
              event.signupUrl,
              event.signupCloses
            );

            return (
              <BlurFade
                key={event.id || `${event.subcom}-${event.title}-${index}`}
                delay={BLUR_FADE_DELAY * (index + 1.5)}
                className="h-full"
                inView
              >
                <EventCard
                  title={event.title}
                  description={description}
                  category={category}
                  tone={
                    category
                      ? SUBCOM_TONES[category] ?? "neutral"
                      : "neutral"
                  }
                  date={event.when || undefined}
                  image={image}
                  imageAlt={event.title}
                  imageCredit={event.imageCredit || undefined}
                  href={event.href || undefined}
                  cta={signupOpen ? "Sign up" : undefined}
                  ctaHref={signupOpen ? event.signupUrl : undefined}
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
