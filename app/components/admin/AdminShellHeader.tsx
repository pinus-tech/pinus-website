"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/contexts/AuthContext";
import { Button } from "@/app/components/ui/button";

export default function AdminShellHeader() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-[60] border-b border-slate-200/90 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-2 text-slate-900 transition-opacity hover:opacity-85"
          >
            <img
              src="/logo-text-pinus.svg"
              alt="PINUS"
              className="h-4 w-auto shrink-0 sm:h-[1.15rem]"
            />
            <span
              className="hidden h-4 w-px shrink-0 bg-slate-300 sm:block"
              aria-hidden
            />
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:inline">
              Admin
            </span>
          </Link>
          <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-indigo-100">
            Console
          </span>
          <nav className="ml-1 flex items-center gap-1 overflow-x-auto no-scrollbar">
            <Link
              href="/admin/dashboard"
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pathname === "/admin/dashboard"
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              Members
            </Link>
            <Link
              href="/admin/content"
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pathname?.startsWith("/admin/content")
                  ? "bg-blue-main text-white"
                  : "text-slate-600 hover:bg-blue-50 hover:text-blue-main"
              }`}
            >
              Content
            </Link>
            <Link
              href="/admin/short-links"
              className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                pathname === "/admin/short-links"
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-900"
              }`}
            >
              Short links
            </Link>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="hidden text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 sm:inline"
          >
            View site
          </Link>
          <span
            className="hidden max-w-[min(14rem,28vw)] min-w-[6ch] truncate text-sm font-medium text-slate-700 md:inline"
            title={user?.name}
          >
            {user?.name}
          </span>
          <Button onClick={handleLogout} variant="red" size="sm">
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
