"use client";

import { useEffect } from "react";

/**
 * Scroll motion for the contact page, on top of the site's Lenis smooth scroll (Lenis eases the real scroll position,
 * so reading it on every scroll event gives smooth, scroll-linked movement):
 * - the hero backdrop, the heading and the decorative arc move at different speeds as you scroll (parallax);
 * - cards, form fields, checklist items and FAQ rows rise in one after another when they come into view.
 * Visitors who prefer reduced motion get none of it; the page is simply there.
 */
export function ContactMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector<HTMLElement>(".cpage");
    if (!root) return;

    // parallax: one CSS variable (px scrolled, only while the hero is on screen) that the styles turn into movement
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = Math.min(window.scrollY, 1200);
      root.style.setProperty("--sy", String(y));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    // staggered entrance: children of [data-stagger] rise in with a small delay each
    const groups = Array.from(root.querySelectorAll<HTMLElement>("[data-stagger]"));
    groups.forEach((g) => {
      Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 8))));
      g.classList.add("stagger");
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("stagger--in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    groups.forEach((g) => io.observe(g));

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
      root.style.removeProperty("--sy");
      groups.forEach((g) => g.classList.remove("stagger", "stagger--in"));
    };
  }, []);

  return null;
}
