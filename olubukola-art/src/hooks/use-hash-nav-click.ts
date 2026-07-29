import type { MouseEvent } from "react";
import { useLocation } from "@tanstack/react-router";

/**
 * TanStack Router only re-runs its hash-scroll-into-view logic when the
 * resolved location actually changes. If you're already on `to`+`hash`
 * (e.g. you scrolled past the Services section and click "Services" again),
 * the router sees an identical location, skips the navigation/scroll-
 * restoration event entirely, and the page just sits there with the same
 * `#hash` in the URL.
 *
 * This hook returns a click handler for hash-anchor Links: if the target
 * `to`+`hash` matches where we already are, it prevents the router's
 * (no-op) navigation and scrolls the element into view directly. Otherwise
 * it does nothing and lets the Link's normal navigation + built-in
 * hash-scroll behavior handle it.
 */
export function useHashNavClick() {
  const location = useLocation();

  return (to: string, hash?: string) =>
    (e: MouseEvent) => {
      if (!hash) return;
      if (location.pathname === to && location.hash === hash) {
        e.preventDefault();
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    };
}
