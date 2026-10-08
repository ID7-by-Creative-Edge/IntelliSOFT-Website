"use client";

import "lenis/dist/lenis.css";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getLenis, jumpToTop, setLenis } from "@/lib/scroll";

/**
 * Smooth (eased) scrolling for the whole site, using Lenis. It replaces the CSS `scroll-behavior: smooth`, which made
 * the browser animate the scroll reset when you changed page: you were carried from wherever you were (often the footer)
 * up to the top. Now a page change always starts at the top instantly.
 *
 * - Links to a place on the same page (`#conversation`) glide there, leaving room for the floating header.
 * - Phones keep their native touch scrolling; Lenis only smooths the mouse wheel and keyboard.
 * - Visitors who ask for reduced motion get the browser's normal scrolling.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4), // fast start, long soft landing
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -96, duration: 1.4 }, // the floating header is about 96px tall
    });
    setLenis(lenis);
    return () => {
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // A new page starts at the top, with no animation. (A link to a place on another page, `/#audiences`, is left to the
  // browser, which jumps to that place.)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!window.location.hash) jumpToTop();
    else getLenis()?.resize();
  }, [pathname]);

  return null;
}
