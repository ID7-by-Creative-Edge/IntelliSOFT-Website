"use client";

import { useEffect, useRef } from "react";

/**
 * Tracks the mouse over its parent and exposes it as CSS variables (--gx, --gy, in %) so a CSS spotlight can
 * follow the cursor. Renders nothing visible. Mouse only; touch and reduced-motion visitors keep the default spot.
 */
export function PointerGlow() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      parent.style.setProperty("--gx", `${x}%`);
      parent.style.setProperty("--gy", `${y}%`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = parent.getBoundingClientRect();
      x = ((e.clientX - r.left) / r.width) * 100;
      y = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    parent.addEventListener("pointermove", onMove);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <span ref={ref} hidden />;
}
