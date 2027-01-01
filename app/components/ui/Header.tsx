"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PUBLIC_NAVIGATION } from "@/lib/config/site";
import { buildLoginUrl } from "@/lib/login-callback";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Button } from "./button";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout, loading } = useAuth();
  const loginHref = buildLoginUrl(pathname);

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

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
  };

  if (pathname?.startsWith("/admin")) {
    return null;
  }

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

          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
            {loading ? (
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-blue-main border-t-transparent" />
            ) : user ? (
              <div className="flex items-center gap-2">
                <Link href="/profile">
                  <Button variant="blue" outline size="sm">
                    Profile
                  </Button>
                </Link>
                {user.isAdmin && (
                  <Link href="/admin/dashboard">
                    <Button variant="yellow" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                <Button onClick={handleLogout} variant="red" size="sm">
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex shrink-0 items-center gap-5">
                <Link
                  href={loginHref}
                  className="text-sm font-bold tracking-wider text-[#292F50] transition-colors hover:text-red-600"
                >
                  SIGN IN
                </Link>
                <Link href="/register">
                  <Button
                    variant="red"
                    size="lg"
                    className="rounded px-4 py-3 text-sm font-bold tracking-wide"
                  >
                    JOIN PINUS
                  </Button>
                </Link>
              </div>
            )}
          </div>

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
            <div className="flex h-full flex-col justify-between gap-8">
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

              <div className="border-t border-gray-100 pt-6">
                {loading ? (
                  <div className="flex justify-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-main border-t-transparent" />
                  </div>
                ) : user ? (
                  <div className="flex flex-col gap-3">
                    <Link href="/profile" onClick={() => setMenuOpen(false)}>
                      <Button variant="blue" outline className="w-full">
                        Profile
                      </Button>
                    </Link>
                    {user.isAdmin && (
                      <Link
                        href="/admin/dashboard"
                        onClick={() => setMenuOpen(false)}
                      >
                        <Button variant="yellow" className="w-full">
                          Admin
                        </Button>
                      </Link>
                    )}
                    <Button
                      onClick={handleLogout}
                      variant="red"
                      className="w-full"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link href={loginHref} onClick={() => setMenuOpen(false)}>
                      <Button variant="red" outline className="w-full">
                        SIGN IN
                      </Button>
                    </Link>
                    <Link href="/register" onClick={() => setMenuOpen(false)}>
                      <Button variant="red" className="w-full">
                        JOIN PINUS
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>

      {pathname !== "/" &&
        pathname !== "/login" &&
        pathname !== "/register" &&
        pathname !== "/verify-email" && (
          <div className="h-14 lg:h-[128px]" aria-hidden="true" />
        )}
    </>
  );
}
