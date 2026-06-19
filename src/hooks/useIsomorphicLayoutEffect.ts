import { useEffect, useLayoutEffect } from "react";

/**
 * useLayoutEffect that gracefully falls back to useEffect on the server
 * to avoid React's SSR warning.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
