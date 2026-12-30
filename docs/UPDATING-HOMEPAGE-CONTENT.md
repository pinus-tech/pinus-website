# Updating the homepage Organisations and Events

This guide is for the committee member who keeps the homepage up to date. You
do not need to touch any component code: all the text, dates, links and photos
live in two files.

| What you want to change | File |
| --- | --- |
| Event cards, the Events heading and its messages | `lib/content/events.ts` |
| Organisation cards and the Organisations heading | `lib/content/organisations.ts` |
| Photos | `public/events/` (events) or `public/` (organisations) |

Each file starts with a list of fields and what they mean. Fields marked
`CHECK` in a comment are drafts that still need confirming.

## Before you start

1. In GitHub Desktop, switch to the main development branch and click
   **Fetch origin**, then **Pull**.
2. Create a new branch named `yourname/what-you-change`, for example
   `dilbertl/add-agusnus-2027`.
3. Make your edits (below), then check them (see "Check your change").
4. Commit, push and open a pull request for someone to review.

## Add an event

Copy this block into the `FEATURED_EVENTS` list in `lib/content/events.ts`.
Put it with the other dated events, newest first. Fill in every line, and
delete the lines marked "optional" that you don't need.

```ts
  {
    slug: "agusnus-2027",                 // unique, lowercase, dashes
    title: "AGUSNUS",
    category: "culture",                  // welfare | career | open-day | culture
    description: "Indonesia's Independence Day celebration at UTown Green.",
    when: "21 August 2027",               // the date text people see
    date: "2027-08-21",                   // YYYY-MM-DD, optional: leave out if unconfirmed
    image: "/events/agusnus-2027.webp",   // optional: leave out for the placeholder
    imageAlt: "Members playing traditional games at AGUSNUS on UTown Green",
    imageCaption: "Photo: AGUSNUS 2027",  // optional: only used when there is no image
    imageCredit: "Photographer Name",     // optional: shown on the photo
    href: "https://example.com/agusnus",  // optional: a PINUS page about the event
    signup: {                             // optional: see "Open sign-up"
      url: "https://forms.gle/your-form",
      closes: "2027-08-14",               // last day to sign up, YYYY-MM-DD
    },
  },
```

Rules that keep the cards looking right:

- **One sentence** for `description`. Long titles are fine; they wrap.
- **Dates are always `YYYY-MM-DD`**, with dashes and two-digit months and days
  (`2027-08-05`, not `2027-8-5`). The site uses Singapore time.
- **`when` is free text**, so it can say "3 to 6 August 2027" or "During
  Ramadan". `date` is what the site uses to decide what is upcoming.
- **Keep every line's comma** at the end, and the `},` after the block.
- **Only link to pages that exist.** If there's no page yet, leave `href` out.

The homepage shows at most six cards: upcoming events first (soonest first),
then the others in the order of the list. When more than six are in the list,
the bottom ones are not shown, so delete the oldest events from time to time.

### Categories and badge colours

The category decides the badge. Don't add new categories or colours: the
PINUS Unity design allows only these four.

| `category` | Badge | Use for |
| --- | --- | --- |
| `"welfare"` | Welfare (red) | Welfare and community events |
| `"career"` | Career (blue) | Career and academic events |
| `"open-day"` | Open day (yellow) | Open days, orientation and outreach |
| `"culture"` | Culture (grey) | Culture and stories |

## Open sign-up

Add a `signup` block with the form link and the **last day** people can sign
up. The site then:

- shows a **Sign up** button on the card until the end of that day, and
- hides the button by itself from the next day. You don't need to remember to
  remove it.

Events without `signup`, and past events, never show a Sign up button.

When no event has a date today or later, the section says "No upcoming events
are scheduled right now." and links to PINUS Instagram. This is expected
between semesters.

## After an event has happened

Nothing breaks if you leave it: the card just stops counting as upcoming. Good
things to do:

- add a photo and the photographer's name, and
- remove the `signup` block if it's still there (it is hidden anyway, but this
  keeps the list tidy).

Only link (`href`) to pages PINUS controls. Links to someone's personal site
break when they move or delete it.

For a yearly event, update `when` and `date` once the next date is confirmed.

## Add or change a photo

1. Only use photos the photographer has agreed PINUS can use.
2. Use a landscape photo, at least **1200 px wide**. Event cards crop to a
   16:10 shape and organisation cards to 4:5, from the centre, so keep the
   people near the middle.
3. Save it as `.webp` or `.jpg`, under about **300 KB**. The album site's
   1200 px versions are a good size.
4. Name it like the event's slug, in lowercase with dashes, for example
   `public/events/agusnus-2027.webp`.
5. In the record, write the path **without** `public`:
   `image: "/events/agusnus-2027.webp"`.
6. Update `imageAlt` to say who and what is in this photo.

### Writing alt text

Screen readers read `imageAlt` aloud to people who can't see the photo.
Describe what's in it in one short sentence:

- Good: "A member jumping in a sack race at AGUSNUS on UTown Green"
- Not helpful: "Photo", "AGUSNUS 2026", "IMG_0042"

Don't start with "Image of" or "Photo of"; screen readers already say it's an
image.

## Change an organisation

Edit its record in `ORGANISATIONS` in `lib/content/organisations.ts`. The same
rules apply: one-sentence `description`, a real `href` or none, and `imageAlt`
that matches the photo. When the link goes somewhere other than the
organisation's own website, set `linkLabel` to say where, for example
`linkLabel: "NUANSA on Instagram"`. Without it, the link reads "Learn about"
and the organisation's name. Organisation cards are cropped to a 4:5 shape, so a
photo with the people in the centre works best.

## Change the section headings or messages

- Events: `EVENTS_SECTION` in `lib/content/events.ts` (heading, "See all
  events" link, the "no upcoming events" message).
- Organisations: `ORGANISATIONS_SECTION` in `lib/content/organisations.ts`.

## Check your change

In the project folder, run:

```
npm run dev
```

Open <http://localhost:3000> and look at both sections: the new card, its
badge, date, photo and link. Try it on a narrow window too. Then stop the
server (Ctrl+C) and run:

```
npx tsc --noEmit
npm run lint
```

Both must finish with no errors. A wrong `category` or a missing required field
shows an error here, pointing at the line to fix. A mistyped date does **not**
show an error, so check dates by eye.

## How "upcoming" stays up to date

The homepage is built once and then served as it is. To keep "upcoming" and
the Sign up buttons correct, `app/page.tsx` needs this line:

```ts
export const revalidate = 3600;
```

It tells the site to rebuild the homepage in the background at most once an
hour, so a Sign up button disappears, and an event stops being "upcoming",
within an hour of the date passing. If buttons stay up after sign-up has
closed, check that this line is still there.
