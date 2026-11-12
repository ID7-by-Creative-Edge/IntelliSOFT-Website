import type Lenis from "lenis";

/**
 * Shared handle on the page's smooth-scroll engine (see components/layout/SmoothScroll.tsx), so other components can
 * scroll or freeze the page without importing Lenis. It is null when smooth scrolling is off (reduced motion, or before
 * the page has loaded), and everything here then falls back to the browser's own scrolling.
 */
let lenis: Lenis | null = null;
let locks = 0;

export const setLenis = (instance: Lenis | null) => {
  lenis = instance;
  if (instance && locks > 0) instance.stop();
};
export const getLenis = () => lenis;

/** Jump to the top instantly (used when the page changes). */
export function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Jump so `el` sits just under the header (used when a list changes page and gets shorter). */
export function jumpToElement(el: HTMLElement, headerOffset = 110) {
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
  if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo(0, top);
}

/** Glide to the top (the Back to top button). */
export function glideToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0, behavior: "auto" });
}

/**
 * Freeze page scrolling (open menu, open video). Returns the function that releases it. Safe to nest: the page only
 * scrolls again once every lock has been released.
 */
export function lockScroll() {
  locks += 1;
  document.body.style.overflow = "hidden";
  lenis?.stop();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      document.body.style.overflow = "";
      lenis?.start();
    }
  };
}
