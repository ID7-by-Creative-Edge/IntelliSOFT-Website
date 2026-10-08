"use client";

import { useEffect, useRef } from "react";

/**
 * Text that appears letter by letter (each letter rising and sharpening out of a blur) the first time it
 * scrolls into view. `offset` continues the stagger, so a second line can start where the first ended.
 * Letters are only hidden once JavaScript has confirmed it can reveal them; reduced-motion visitors just see the text.
 */
export function LetterReveal({ text, offset = 0 }: { text: string; offset?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span className="lr" ref={ref} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="lr__l" aria-hidden="true" style={{ "--l": i + offset } as React.CSSProperties}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
