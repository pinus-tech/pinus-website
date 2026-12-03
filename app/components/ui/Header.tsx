"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PUBLIC_NAVIGATION } from "@/lib/config/site";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:p-3 focus:text-blue-main"
      >
        Skip to content
      </a>
      <header className="fixed left-0 top-0 z-50 w-full bg-white shadow-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            aria-label="PINUS home"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center"
          >
            <img
              src="/logo-icon-pinus.svg"
              alt=""
              className="h-8 motion-safe:animate-[spin_4500ms_linear_infinite]"
            />
            <img src="/logo-text-pinus.svg" alt="PINUS" className="ml-3 h-4" />
          </Link>
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-2 md:flex"
          >
            {PUBLIC_NAVIGATION.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-base font-medium hover:bg-gray-50 hover:text-blue-main ${pathname === href ? "text-blue-main" : "text-gray-700"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="rounded-md border border-gray-200 px-3 py-2 text-gray-700 md:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-gray-100 bg-white px-4 py-3 md:hidden"
          >
            {PUBLIC_NAVIGATION.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={pathname === href ? "page" : undefined}
                className={`block rounded-md px-3 py-3 text-base hover:bg-gray-50 ${pathname === href ? "font-semibold text-blue-main" : "text-gray-700"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
        {/* Account controls and Participate dropdown are parked. See docs/RESTORING_FEATURES.md. */}
      </header>
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
