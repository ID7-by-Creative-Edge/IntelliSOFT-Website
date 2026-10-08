"use client";

import { useEffect, useRef, useState } from "react";
import { glideToTop } from "@/lib/scroll";

const SHOW_AFTER = 700; // px scrolled before the button appears
const RING_R = 27;
const RING_LEN = 2 * Math.PI * RING_R;

/**
 * Floating "back to top" button. It appears once you have scrolled down, a ring around it fills as you
 * move through the page, and clicking scrolls smoothly to the top (instantly for reduced motion).
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(RING_LEN * (1 - p)));
      setVisible(window.scrollY > SHOW_AFTER);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toTop = () => glideToTop();

  const arrow = (cls: string) => (
    <svg className={cls} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M9 15V3M4 8l5-5 5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <button
      type="button"
      className={`totop${visible ? " is-visible" : ""}`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={toTop}
      data-track="cta"
      data-track-id="back_to_top"
      data-track-location="floating"
    >
      <svg className="totop__ring" viewBox="0 0 60 60" aria-hidden="true">
        <circle className="totop__track" cx="30" cy="30" r={RING_R} />
        <circle
          ref={ring}
          className="totop__progress"
          cx="30"
          cy="30"
          r={RING_R}
          strokeDasharray={RING_LEN}
          strokeDashoffset={RING_LEN}
        />
      </svg>
      <span className="totop__disc">
        <span className="totop__arrow" aria-hidden="true">
          {arrow("totop__a")}
          {arrow("totop__b")}
        </span>
      </span>
    </button>
  );
}
