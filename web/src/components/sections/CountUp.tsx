"use client";

import { useEffect, useState } from "react";

interface Props {
  to: number;
  suffix: string;
  /** True while the section is in view. Becoming true starts the count; becoming false resets it to 0 so it can replay. */
  active: boolean;
  /** False when JS can't or shouldn't animate (reduced motion, or before the first observation): show the final number. */
  armed: boolean;
  /** Start offset in ms, used to stagger the stats. */
  delay?: number;
  duration?: number;
}

/** Counts from 0 to `to`, decelerating (ease-out quart) so it settles gently. Replays every time `active` turns true. */
export function CountUp({ to, suffix, active, armed, delay = 0, duration = 2600 }: Props) {
  const [n, setN] = useState(to);

  useEffect(() => {
    if (!armed) {
      setN(to);
      return;
    }
    if (!active) {
      setN(0);
      return;
    }
    let raf = 0;
    const start = setTimeout(() => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - t0) / duration, 1);
        setN(Math.round(to * (1 - Math.pow(1 - t, 4))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, [active, armed, to, delay, duration]);

  return (
    <span aria-label={`${to}${suffix}`}>
      <span aria-hidden="true">
        {n}
        {suffix}
      </span>
    </span>
  );
}
