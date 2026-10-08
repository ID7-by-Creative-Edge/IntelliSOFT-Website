"use client";

import { useEffect, useRef, useState } from "react";
import { WordReveal } from "@/components/ui/WordReveal";
import type { StatsSection } from "@/types/content";
import { CountUp } from "./CountUp";

/**
 * Four headline numbers. Every time the row scrolls into view the numbers count up again, one after
 * another, and the labels and captions rise in; when it scrolls out they reset so the next visit replays.
 * Without JavaScript, or with reduced motion, the final numbers are simply shown.
 */
export function StatsRow({ heading, stats }: Omit<StatsSection, "__component">) {
  const grid = useRef<HTMLUListElement>(null);
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = grid.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section stats" aria-labelledby="stats-h">
      <h2 id="stats-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <ul ref={grid} className={`stats__grid${armed ? " is-armed" : ""}${active ? " is-in" : ""}`}>
        {stats.map((s, i) => (
          <li key={s.label} className="stat" style={{ "--i": i } as React.CSSProperties}>
            <span className="stat__value">
              <CountUp to={s.value} suffix={s.suffix ?? ""} active={active} armed={armed} delay={i * 350} />
            </span>
            <span className="stat__label">{s.label}</span>
            <span className="stat__caption">{s.caption}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
