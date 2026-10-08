"use client";

import { useEffect, useRef } from "react";

/**
 * Text whose words resolve one after another (rising and sharpening out of a blur, with the shared
 * spring settle) the first time it scrolls into view. Words are only hidden once JavaScript has
 * confirmed it can reveal them, and visitors who prefer reduced motion just see the text.
 */
export function WordReveal({ text }: { text: string }) {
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
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span className="wr" ref={ref}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="wr__w" style={{ "--w": i } as React.CSSProperties}>
            {word}
          </span>
        </span>
      ))}
    </span>
  );
}
