# Restoring parked features

## What “disabled” means

The navigation entries and root `AuthProvider` wiring are commented out. Existing feature route folders are preserved in `app/_disabled/`. Next.js treats an underscore-prefixed folder as private, so its `page.tsx` files are not registered as page routes. This also blocks access through old direct page URLs, instead of only hiding menu links.

The backend API routes, models, auth utilities, Firebase helpers, and existing form/admin UI components remain in their original locations. They were not modified or decommissioned. Do not remove their dependencies just because their UI is currently parked.

## Parked folders

`admin`, `bikin-blog`, `blog`, `contact-us`, `examples`, `f`, `faq`, `forms`, `guides`, `login`, `marketplace`, `pbl`, `profile`, `register`, `sharing-sessions`, `u`, and `verify-email`.

The former Participate menu linked to Forms and Marketplace; there was no separate `/participate` page.

FAQ and Guides have new active implementations inside Resources. Their old standalone pages are retained for reference, not intended to be restored alongside Resources without a deliberate routing decision.

## Restore deliberately, one feature at a time

1. Move the selected folder from `app/_disabled/<feature>` back to `app/<feature>`. Same-feature imports remain relative; imports of shared components were converted to stable `@/app/...` aliases when parked.
2. For account-dependent features, restore the `AuthProvider` import and wrapping element in `app/layout.tsx`. Restore `/login` and any required registration/profile routes too. Account state is needed by the existing feature components.
3. Add the corresponding menu link in `lib/config/site.ts`. The current header has no account controls; use `app/_disabled/reference/components/ui/Header.tsx.txt` as a reference when restoring them.
4. Admin and `/u/` pages previously hid the public header/footer. Restore those route-specific shell rules if those features return; the original Header/Footer reference files show them. The new Footer is a server component, so use a suitable client wrapper or separate layouts for pathname-based visibility.
5. Preserve the existing API authorization checks. Check the feature against its real backend and environment settings.
6. Update the allowed routes and parked folder list in `scripts/check-public-scope.mjs` only after agreeing the new scope. The four-page assertions should fail until they are deliberately updated.

`app/_disabled/reference/` files end in `.txt` so they do not participate in type checking or routing. Restore source from those references selectively rather than moving that entire folder into the public route tree.
