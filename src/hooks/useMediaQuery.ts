import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a CSS media query. Returns the correct value on the very first
 * render (no post-mount flip), so it is safe to gate expensive mounts on it.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}
