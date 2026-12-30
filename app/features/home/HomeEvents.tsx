import Image from "next/image";
import Link from "next/link";
import { HOME_EVENTS } from "@/lib/content/home";
import { homeStyles } from "./home-styles";

/** Curated design photos; the events route continues to show live event data. */
export default function HomeEvents() {
  // Figma uses a wide/narrow first row and a narrow/wide second row.
  // When adding photos, update this split and the eventRow Tailwind recipe together.
  const eventRows = [HOME_EVENTS.slice(0, 2), HOME_EVENTS.slice(2)];

  return (
    <section className={homeStyles.section} aria-labelledby="events-title">
      <div className={homeStyles.eventsHeader}>
        <div>
          <p className={homeStyles.eyebrow}>Events</p>
          <h2 id="events-title" className={homeStyles.heading}>
            Our Events
          </h2>
        </div>
        <Link href="/events" className={homeStyles.moreLink}>
          See more here{" "}
          <img
            src="/home/arrow-blue.svg"
            width={14.2071}
            height={9.37377}
            alt=""
            className={homeStyles.moreArrow}
          />
        </Link>
      </div>
      <div className={homeStyles.eventGrid}>
        {eventRows.map((row, index) => (
          <div className={homeStyles.eventRow} key={index}>
            {row.map((event) => (
              <figure key={event.title} className={homeStyles.eventPhoto}>
                {event.crop ? (
                  // Native images allow the original Figma crop percentages;
                  // the remaining photos use Next Image with object-fit: cover.
                  <img
                    src={event.image}
                    alt={event.alt}
                    loading="lazy"
                    className={homeStyles[event.crop]}
                  />
                ) : (
                  <Image
                    src={event.image}
                    alt={event.alt}
                    fill
                    sizes="(max-width: 900px) calc(100vw - 40px), (max-width: 1440px) 53vw, 755px"
                    className={homeStyles.cover}
                  />
                )}
                <figcaption className={homeStyles.eventCaption}>
                  <img src={event.dot} width={10} height={10} alt="" />
                  {event.title}
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
