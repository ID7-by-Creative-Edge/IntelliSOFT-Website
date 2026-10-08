"use client";

import { useEffect, useRef, useState } from "react";
import { createSpring } from "./spring";

const DESKTOP = "(min-width: 901px)";
type PillKey = "x" | "y" | "w" | "s" | "o";
type PillPose = Record<PillKey, number>;

/**
 * Header with a single spring-driven nav pill.
 * The pill rests "parked" below/left of the first link (small, invisible), springs up to the hovered link,
 * slides between links, and returns to the parked pose when the pointer leaves.
 */
export function NavHover({ links }: { links: { label: string; href: string }[] }) {
  const [veil, setVeil] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pill = useRef<{
    spring: ReturnType<typeof createSpring<PillKey>>;
    parked: () => PillPose;
    hovered: (a: HTMLElement) => PillPose;
    link: HTMLElement | null;
  } | null>(null);

  useEffect(() => {
    const navEl = navRef.current;
    const pillEl = pillRef.current;
    if (!navEl || !pillEl) return;

    const firstLink = () => navEl.querySelector<HTMLElement>("a");
    const parked = (): PillPose => {
      const first = firstLink();
      const h = first?.offsetHeight ?? 40;
      return { x: first?.offsetLeft ?? 0, y: h * 1.35, w: first?.offsetWidth ?? 80, s: 0.4, o: 0 };
    };
    const hovered = (a: HTMLElement): PillPose => ({ x: a.offsetLeft, y: 0, w: a.offsetWidth, s: 1, o: 1 });
    const apply = (v: PillPose) => {
      pillEl.style.width = `${v.w}px`;
      pillEl.style.opacity = String(Math.max(0, Math.min(1, v.o)));
      pillEl.style.transform = `translate3d(${v.x}px, ${v.y}px, 0) scale(${v.s})`;
    };

    const spring = createSpring<PillKey>(parked(), apply);
    pill.current = { spring, parked, hovered, link: null };
    spring.jump(parked());

    // On resize, re-measure without animating.
    const ro = new ResizeObserver(() => {
      const cur = pill.current;
      if (!cur) return;
      spring.jump(cur.link ? cur.hovered(cur.link) : cur.parked());
    });
    ro.observe(navEl);
    return () => {
      ro.disconnect();
      spring.stop();
      pill.current = null;
    };
  }, []);

  /** Send the pill to link `a`, or back to its parked pose when `a` is null. */
  const highlight = (a: Element | null) => {
    const navEl = navRef.current;
    const p = pill.current;
    if (!navEl || !p) return;
    navEl.querySelectorAll("a.is-hot").forEach((x) => x.classList.remove("is-hot"));
    const link = a && window.matchMedia(DESKTOP).matches ? (a as HTMLElement) : null;
    p.link = link;
    const target = link ? p.hovered(link) : p.parked();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) p.spring.jump(target);
    else p.spring.to(target);
    link?.classList.add("is-hot");
    setVeil(!!link);
  };

  return (
    <header className={`header${veil ? " header--veil" : ""}`}>
      {/* blurs + dims the page behind the header while a link is hovered */}
      <div className="header__veil" aria-hidden="true" />
      <div className="header__bar">
        <nav
          className="header__nav"
          aria-label="Primary"
          ref={navRef}
          onPointerOver={(e) => e.pointerType === "mouse" && highlight((e.target as Element).closest("a"))}
          onPointerLeave={() => highlight(null)}
          onFocus={(e) => highlight((e.target as Element).closest("a"))}
          onBlur={() => highlight(null)}
        >
          <span className="header__pill" ref={pillRef} aria-hidden="true" />
          {links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
