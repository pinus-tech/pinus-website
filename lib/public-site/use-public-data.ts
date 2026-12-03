"use client";
import { useEffect, useState } from "react";

/** Aborts stale requests when the selected article changes or the page unmounts. */
export function usePublicData<T>(url: string) {
  const [state, setState] = useState<{
    url: string;
    data: T | null;
    loading: boolean;
    error: string | null;
  }>({ url, data: null, loading: true, error: null });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({ url, data: null, loading: true, error: null });
    async function load() {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok)
          throw new Error("We couldn’t load this content. Please try again.");
        const data = (await response.json()) as T;
        if (!controller.signal.aborted)
          setState({ url, data, loading: false, error: null });
      } catch (error) {
        if (!controller.signal.aborted)
          setState({
            url,
            data: null,
            loading: false,
            error:
              error instanceof Error
                ? error.message
                : "Unable to load content.",
          });
      }
    }
    void load();
    return () => controller.abort();
  }, [url, attempt]);
  return {
    data: state.url === url ? state.data : null,
    loading: state.url !== url || state.loading,
    error: state.url === url ? state.error : null,
    retry: () => setAttempt((value) => value + 1),
  };
}
