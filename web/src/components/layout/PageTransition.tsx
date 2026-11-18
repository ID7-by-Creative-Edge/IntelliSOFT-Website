"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type StartViewTransition = (update: () => Promise<void>) => unknown;

/**
 * A soft crossfade when you move to another page. It uses the browser's View Transitions API: the old page is held
 * on screen while the new one loads, then the new page slides up over it as a rounded sheet while the old one recedes (the header stays where it is).
 * The look is in globals.css under "page transitions".
 *
 * Browsers without the API, visitors who ask for reduced motion, links that open a new tab, modified clicks, links to
 * other sites and links to a place on the same page are all left alone: the page just changes as normal.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const waiting = useRef<(() => void) | null>(null);

  // The new page has rendered: let the transition finish.
  useEffect(() => {
    const done = waiting.current;
    if (!done) return;
    waiting.current = null;
    window.setTimeout(done, 30); // a moment for the new page to settle; not tied to animation frames
  }, [pathname]);

  useEffect(() => {
    type WithTransitions = Document & { startViewTransition?: StartViewTransition };
    if (!(document as WithTransitions).startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (url.pathname.startsWith("/api/")) return;

      e.preventDefault(); // the framework's own link handler sees this and steps aside
      (document as WithTransitions).startViewTransition!(
        () =>
          new Promise<void>((resolve) => {
            waiting.current = resolve;
            router.push(url.pathname + url.search + url.hash);
            // a page that takes too long to load must not leave the old one frozen on screen
            window.setTimeout(() => {
              if (waiting.current === resolve) {
                waiting.current = null;
                resolve();
              }
            }, 2500);
          }),
      );
    };

    // capture phase: run before the framework's link handler
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
