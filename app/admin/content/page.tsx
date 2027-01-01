"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/contexts/AuthContext";
import { buildLoginUrl } from "@/lib/login-callback";
import AdminContentPanel from "@/app/components/admin/AdminContentPanel";

export default function AdminContentPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (authLoading) return;
    if (user === null) {
      router.push(buildLoginUrl(pathname));
      return;
    }
    if (!user.isAdmin) {
      router.push("/");
    }
  }, [user, authLoading, router, pathname]);

  if (authLoading || user === null || !user?.isAdmin) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto h-11 w-11 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
          <p className="mt-4 text-sm font-medium text-slate-600">Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-500">
          Loading content manager…
        </div>
      }
    >
      <AdminContentPanel />
    </Suspense>
  );
}
