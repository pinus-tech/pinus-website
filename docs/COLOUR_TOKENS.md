# PINUS Unity colour tokens

`app/globals.css` is the source of colour values. The `--pn-*` variables follow
the light/dark semantic table in the supplied `PINUS-Unity-Design-System.md`,
cross-checked against `PINUS-Unity.zip` (`PINUS-Unity/PINUS-Unity.md`).
The reference documents inform the colour implementation; their typography,
shape, content, and component guidance are outside this change.

## Using the tokens

Tailwind exposes the variables under `pn` in `tailwind.config.ts`:

```tsx
<section className="bg-pn-surface text-pn-ink">
  <h2 className="text-pn-ink-heading">About us</h2>
  <p className="text-pn-ink-muted">Secondary information</p>
  <a className="text-pn-link hover:text-pn-link-hover" href="/events">
    See events
  </a>
</section>
```

Use tokens by purpose, even when two values currently match: `primary` is a
button fill, `ink-heading` is heading text, and `brand-blue` is a brand colour.
Avoid local hex values or new component-specific copies of the palette.

## Groups and themes

- Surfaces: `bg`, `bg-alt`, `bg-band`, `surface`, `media-bg`, `media-dot`.
- Text and borders: `ink`, `ink-heading`, `ink-muted`, `eyebrow`, `line`,
  `line-strong`.
- Interaction: `primary`, `primary-hover`, `on-primary`, `accent`,
  `accent-hover`, `on-accent`, `hover-tint`, `link`, `link-hover`, `focus-ring`.
- Brand/logo: `brand-red`, `brand-yellow`, `brand-blue`, `logo-navy`, `logo-word`.
- Features: `tone-{blue,red,yellow,neutral}-{bg,ink}`.
- Other: `overlay`, `on-red`, `on-yellow` (black text on those brand fills).

There are 36 table tokens plus the two documented brand-fill text colours.
`:root` defaults to light. Add `data-theme="dark"` to a page or band, or
`data-theme="light"` inside a dark scope to reset the semantic palette.
There is no theme-switching control; legacy components have not all been
migrated to dark mode.

## Landing-page mapping verified against Figma

Reference: https://www.figma.com/design/G4PRjCMLba9ReFIcgbuFjD/PINUS-Unity-design-system--Copy-?node-id=2123-89

The approved landing-page frame uses some colours differently from the general
Unity guidance. Centralising values must preserve the frame rather than change
its appearance. The 38 general tokens keep their documented values; six
`home-*` tokens preserve the frame's body black, inverse band text, band fill,
and three mission-card tints.

| Element | Token / light-mode Figma value |
| --- | --- |
| Body text and event captions | `home-ink`: #000000 |
| Headings and organisation names | `ink-heading`: #232e6e |
| Hero description, organisation subtitles, section labels | `eyebrow`: #ac2a25 |
| Guide CTA fill / text | `brand-red`: #f7423b / `on-accent`: #ffffff |
| Secondary action text and border | `brand-red`: #f7423b |
| Vision background / text | `home-band`: #232e6e / `home-band-ink`: #ffffff |
| Vision label and decorative yellow rule | `brand-yellow`: #ebb727 |
| Mission numerals 1 and 5 / 2 and 4 / 3 | `brand-red` / `brand-yellow` / `tone-blue-ink` |
| Mission titles | Matching `tone-*-ink`: #ac2a25, #6f530d, #232e6e |
| Mission card backgrounds | `home-mission-red-bg`: #fee6e6, `home-mission-yellow-bg`: #fcf3dc, `home-mission-blue-bg`: #eff0f4 |
| Event caption background / event link | `bg-alt`: #f5f5f5 / `link`: #232e6e |
| Keyboard focus colour | `focus-ring` |

The landing page's mission-number colour and title colour are separate roles.
The Vision section has explicit inverse text styles rather than forcing all of
its descendants into the generic dark palette. Dark `home-*` values fall back
to the Unity dark surface/ink tokens where the Figma frame has no dark variant.

Figma does not specify hover/focus states for this frame. Existing interactive
behaviour uses the shared `accent-hover`, `hover-tint`, `link-hover`, and
`focus-ring` tokens. Page structure, typography, spacing, assets, and navigation
are unchanged by this colour correction.

The existing `--blue-main`, `--red-main`, and other legacy variables retain
their values for pages/components not migrated here. Email HTML, archived
features, library styles, and SVG brand artwork are not rewritten.
