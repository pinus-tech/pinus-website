# Junior developer handoff

## Scope

Work on Home, Resources, Committee, and Events. Resources contains both Guides and FAQ. Keep the current visual identity. Do not re-enable accounts, admin, forms, marketplace, blog, contact, or Participate navigation as part of this work.

## File ownership

| Workstream | Start here | Supporting files |
| --- | --- | --- |
| Landing | `app/features/home/HomePage.tsx` (content and all sections) | `app/features/home/home-styles.ts` (Tailwind recipes) |
| Resources | `app/features/resources/ResourcesPage.tsx` | `GuideList.tsx`, `GuideArticle.tsx`, `FaqSection.tsx`, `lib/content/faq.ts`, `lib/public-site/resources.ts` |
| Committee | `app/features/committee/CommitteePage.tsx` | `CommitteeGroup.tsx`, `lib/data/committee.ts`, `lib/content/committee-groups.ts` |
| Events | `app/features/events/EventsPage.tsx` | `EventCard.tsx`, `lib/content/event-categories.ts` |
| Shared layout | `app/components/site/` | `app/components/ui/Header.tsx`, `Footer.tsx`, `lib/config/site.ts` |

Each `app/.../page.tsx` is a small route entry point. Keep page logic in its feature folder. Put reusable page framing in `app/components/site/`; continue using the existing low-level UI components in `app/components/ui/`.

## Data flow

- Home: page copy, mission cards, event photos, and organisation image paths at the top of `app/features/home/HomePage.tsx`.
- Committee: the existing local roster in `lib/data/committee.ts`; no request is needed. The roster still says 2025/2026. Updating the year and people is a separate content task.
- Guides: `/api/guides` reads the existing Notion guide database; `normalizeGuides` converts its fields for the UI. Keep Notion property parsing in that helper.
- Guide articles: `/api/guides-page?id=...` returns the Notion record map. Articles stay within Resources. Internal Notion page links also use Resources URLs.
- FAQ: the existing questions and answers in `lib/content/faq.ts`. The answer naming Cullen was preserved; confirm the joining instructions with the content owner.
- Events: `/api/events` supplies the existing list. Filtering is done in the frontend so a category with no matches shows an empty state, even though the preserved API falls back to all events for an unmatched server-side filter.
- Shared fetch state: `lib/public-site/use-public-data.ts` handles loading, errors, retries, and cancelling stale requests.

Notion database field names and API response formats have not changed. Keep the existing Notion environment values. Server secrets must stay in API/server files.

## Working conventions

- Edit the navigation once in `lib/config/site.ts`; both header and footer use it.
- Use `PublicPage` for subpage banners, headings and spacing. `PageHero` also supports the existing taller landing banner.
- Keep content changes separate from presentation changes when possible.
- Use actual links for navigation. Resources and Events read their selection from the URL, so bookmarks and browser Back/Forward work.
- Keep loading, empty and failure states. Do not replace errors with automatic page reloads.
- The homepage and committee remain server components. Add `use client` only where browser state or interaction requires it.
- `_disabled` is a private Next.js folder. Never import a parked page into an active feature just to reuse a small UI element; extract that element instead.
- Retain the existing dependencies for now. Private route folders stop routing, but the repository's TypeScript configuration may still type-check their `.tsx` files.

## Suggested first assignments

| Owner | Bounded first task | Done when |
| --- | --- | --- |
| Landing developer | Review spacing and organisation image crops at mobile and desktop widths | Existing content and brand colours are retained; no horizontal overflow |
| Resources developer | Verify real Notion guides, deep links, and FAQ copy | Both guide categories load; an article opens in Resources; Back works; FAQ accordion works |
| Committee developer | Confirm roster and images with the committee owner | Every member has the correct group, name, role and image; group links scroll correctly |
| Events developer | Verify all category names against Notion | Every category filters correctly; no-match, loading and retry states work |
| Lead/shared owner | Review navigation and integration | Exactly four public page routes; no account requests during public navigation |

## Acceptance check in the complete repository

Run `node scripts/check-public-scope.mjs` and the existing project's type/build commands. Then check desktop and mobile navigation, keyboard focus, all resource tabs, article links and hash links, FAQ expansion, committee anchors, event categories, and failure/retry behaviour using the real backend.

Former page paths such as `/marketplace`, `/forms`, `/blog`, `/contact-us`, `/login` and `/admin/dashboard` should return a not-found page. This is intentional for this handoff. Their API paths remain available.
