# Validation

Checks completed for this handoff:

- Exactly four public page routes: `/`, `/resources`, `/committee`, `/events`.
- All 17 parked feature folders retained under the private `_disabled` folder.
- The active page/layout import graph resolves across 37 local source files and does not import account context, MongoDB models, Firebase upload helpers, or parked pages.
- Strict TypeScript check passed for the active root layout and four pages, including their transitive source imports, against an isolated validation dependency set (TypeScript 5.9.3, Next 15.5.12, React 19). This does not establish compatibility with an unknown original lockfile.
- All 167 `.ts`/`.tsx` source files passed TypeScript syntax/transpilation checks. Parked features were syntax-checked, not fully type-checked or runtime-tested.
- Local import paths resolve for both active and parked files.
- Every original `app/api` file and every original `lib` file is byte-identical to the uploaded baseline. New `lib/content`, `lib/config`, and `lib/public-site` files are additions.
- Resource normalization, missing Notion metadata, description deep-link parsing, and URL encoding were checked with local fixtures.

## Repeatable scope check

Run `node scripts/check-public-scope.mjs` from the complete repository. It needs Node.js and no extra packages. It checks public routes, parked feature folders, and active local imports.

## Not verified here

The input did not include `package.json`, a lockfile, Next/Tailwind/TypeScript configuration, `public/` assets, or configured backend credentials. A complete production build, actual Notion responses, browser rendering, and real image loading were not verified. No site was deployed. Retain the existing project dependency versions and run its normal checks after integration.

The current look was retained through the existing style rules, image paths and UI components; pixel-for-pixel visual equivalence has not been claimed. Navigation was intentionally simplified, shared subpage spacing was consolidated, and committee columns now use responsive CSS rather than a viewport listener.
