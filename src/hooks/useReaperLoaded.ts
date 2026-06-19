"use client";

import { useEffect, useState } from "react";

/**
 * Resolves true once the preloader boot sequence has finished (or
 * immediately on client-side navigations where the preloader is gone).
 */
export function useReaperLoaded() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const flag = (window as unknown as { __reaperLoaded?: boolean })
      .__reaperLoaded;
    if (flag) {
      setLoaded(true);
      return;
    }
    const onLoaded = () => setLoaded(true);
    window.addEventListener("reaper:loaded", onLoaded);
    // Safety fallback in case the event was missed.
    const timeout = setTimeout(() => setLoaded(true), 5000);
    return () => {
      window.removeEventListener("reaper:loaded", onLoaded);
      clearTimeout(timeout);
    };
  }, []);

  return loaded;
}
