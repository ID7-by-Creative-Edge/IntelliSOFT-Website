"use client";

import "lenis/dist/lenis.css";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { getLenis, jumpToTop, setLenis, syncToBrowserScroll } from "@/lib/scroll";

// Lenis instead of CSS scroll-behavior:smooth, which also animated the scroll reset on navigation (footer -> top glide).
// Route change: instant jump to top. Hash links: glide with header offset. Back/Forward: keep browser position.
// Touch: native. Reduced motion: Lenis off.
export function SmoothScroll() {
  const pathname = usePathname();
  const first = useRef(true);
  const viaHistory = useRef(false);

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

  useEffect(() => {
    const markHistoryNavigation = () => (viaHistory.current = true);
    window.addEventListener("popstate", markHistoryNavigation);
    return () => window.removeEventListener("popstate", markHistoryNavigation);
  }, []);

  // A new page starts at the top, with no animation. (A link to a place on another page, `/#audiences`, is left to the
  // browser, which jumps to that place.)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (viaHistory.current) {
      viaHistory.current = false;
      syncToBrowserScroll();
      return;
    }
    if (!window.location.hash) jumpToTop();
    else getLenis()?.resize();
  }, [pathname]);

  return null;
}
