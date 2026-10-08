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
    const apply = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const near = px >= 0 && py >= box.top - 80 && py <= box.bottom + 40;
      for (const l of letters) {
        const r = l.getBoundingClientRect();
        const k = near ? Math.exp(-(((px - (r.left + r.width / 2)) / 150) ** 2)) : 0;
        l.style.translate = k > 0.01 ? `0 ${(-k * box.height * 0.08).toFixed(1)}px` : "";
      }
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
