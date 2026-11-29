"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type StartViewTransition = (update: () => Promise<void>) => unknown;

// View Transitions crossfade on internal navigation. Skipped for: no API support, reduced motion, target=_blank,
// modifier clicks, external links, same-page links, /api/*. Styles: styles/14-scroll-and-large-screens.css.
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
