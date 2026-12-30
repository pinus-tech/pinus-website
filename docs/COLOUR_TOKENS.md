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
`data-theme="light"` inside a dark scope to reset the entire semantic palette.
The landing-page Vision band uses a local dark scope. This change does not add
a theme-switching control or migrate every legacy component to dark mode.

## Landing-page mapping

| Element | Semantic colour |
| --- | --- |
| Page background / body copy | `bg` / `ink` |
| Headings / lead and metadata | `ink-heading` / `ink-muted` |
| Eyebrows / decorative yellow rule | `eyebrow` / `brand-yellow` |
| Guide CTA | `primary`, `on-primary`, `primary-hover` |
| Secondary action | `ink-heading`, `hover-tint` |
| Vision band | `bg-band`, `ink`, `ink-heading`, `eyebrow` in dark scope |
| Mission cards | Matching `tone-*-bg` and `tone-*-ink` |
| Event captions / event link | `bg-alt`, `ink` / `link`, `link-hover` |
| Keyboard focus colour | `focus-ring` |

The old mission tints (`#fee6e6`, `#fcf3dc`, `#eff0f4`) and hover red (`#db302a`)
are not design-system values, so they were replaced with the approved semantic
colours. Mission numbers use their tone's ink colour, avoiding yellow text on a
light background. The guides CTA uses the primary palette; the accent palette
is reserved for Join PINUS. These are intentional colour adjustments, while
page structure, typography, spacing, assets, and navigation stay unchanged.

The existing `--blue-main`, `--red-main`, and other legacy variables retain
their values for pages/components not migrated here. Email HTML, archived
features, library styles, and SVG brand artwork are not rewritten.
