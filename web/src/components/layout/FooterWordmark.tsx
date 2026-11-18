"use client";

import { useEffect, useRef } from "react";

/**
 * The oversized wordmark. Each letter rises into place in turn (with the shared spring wobble) the
 * first time it scrolls into view, and letters near the cursor lift slightly as it passes over them.
 * Decorative, so it is hidden from assistive tech (the logo above carries the name).
 */
export function FooterWordmark({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // letters simply stay visible
    el.classList.add("is-armed"); // hide the letters only once we know we can animate them

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);

    // letters near the cursor lift (mouse only)
    const area = el.closest("footer") ?? el;
    const letters = Array.from(el.querySelectorAll<HTMLElement>(".wm__l"));
    let raf = 0;
    let px = -1;
    let py = -1;
    // each letter's centre, measured once (and again on resize): the letters only move up and down, so it never changes.
    // Reading positions while also writing styles made the browser re-lay-out the page for every letter on every mouse move.
    let centres: number[] = [];
    const measure = () => {
      centres = letters.map((l) => {
        const r = l.getBoundingClientRect();
        return r.left + r.width / 2;
      });
    };
    measure();
    document.fonts?.ready.then(measure); // letter widths change once the web font arrives
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const apply = () => {
      raf = 0;
      const box = el.getBoundingClientRect(); // the only layout read this frame
      // only over the wordmark itself: a zone above it would catch the social icons and make the letters react to them
      const near = px >= 0 && py >= box.top && py <= box.bottom + 40;
      letters.forEach((l, i) => {
        const k = near ? Math.exp(-(((px - centres[i]!) / 150) ** 2)) : 0;
        const next = k > 0.01 ? `0 ${(-k * box.height * 0.08).toFixed(1)}px` : "";
        if (l.style.translate !== next) l.style.translate = next;
      });
    };
    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      if (pe.pointerType !== "mouse") return;
      px = pe.clientX;
      py = pe.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      px = -1;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <p className="footer__wordmark" ref={root} aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span key={i} className="wm__l" style={{ "--i": i } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </p>
  );
}
