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
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-pn-surface focus:p-3 focus:text-blue-main"
      >
        Skip to content
      </a>

      <header className="fixed left-0 top-0 z-50 w-full bg-transparent">
        <div className="relative z-50 mx-auto mt-0 flex h-14 w-full items-center justify-between gap-4 bg-pn-surface px-4 py-2 shadow-md sm:px-6 lg:mt-6 lg:h-auto lg:w-[80%] lg:max-w-[1500px] lg:rounded lg:px-4 lg:py-2">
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
            <img
              src="/logo-text-pinus.svg"
              alt="PINUS"
              className="ml-2 h-4 sm:ml-3"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden min-w-0 items-center gap-1 lg:flex xl:gap-2"
          >
            {PUBLIC_NAVIGATION.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-[15px] font-medium transition-colors hover:text-red-600 ${
                  pathname === href ? "text-red-600" : "text-[#292F50]"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="rounded-md border border-gray-200 px-3 py-2 text-gray-700 lg:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-pn-surface p-6 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {PUBLIC_NAVIGATION.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`block rounded-md px-3 py-3 text-lg transition-colors hover:bg-gray-50 hover:text-red-600 ${
                    pathname === href
                      ? "font-semibold text-red-600"
                      : "text-[#292F50]"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        )}

        {/* Account controls and Participate remain disabled.
            See docs/RESTORING_FEATURES.md for restoration instructions. */}
      </header>

      {pathname !== "/" && (
        <div className="h-14 lg:h-[128px]" aria-hidden="true" />
      )}
    </>
  );
}