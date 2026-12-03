/** Single source of truth for public header and footer navigation. */
export const PUBLIC_NAVIGATION = [
  { href: "/", label: "Home" },
  { href: "/resources", label: "Resources" },
  { href: "/committee", label: "Committee" },
  { href: "/events", label: "Events" },
] as const;

// Parked features: restore their folders from app/_disabled before enabling links.
// { href: "/blog", label: "Blog" },
// { href: "/forms", label: "Forms" },
// { href: "/marketplace", label: "Marketplace" },
// { href: "/contact-us", label: "Contact" },
// { href: "/login", label: "Sign in" },
// { href: "/register", label: "Register" },
// "Participate" grouped Forms and Marketplace; it had no standalone route.
export const SOCIAL_LINKS = [
  {
    href: "https://www.instagram.com/pinusonline",
    label: "Instagram",
    icon: "/ic-instagram-white.svg",
  },
  {
    href: "https://www.facebook.com/PerhimpunanIndonesiaNUS",
    label: "Facebook",
    icon: "/ic-facebook-white.svg",
  },
  {
    href: "https://www.youtube.com/channel/UCfYU_ttUpJWNEKIbiWoQQHQ",
    label: "YouTube",
    icon: "/ic-youtube-white.svg",
  },
] as const;
