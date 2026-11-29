"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { lockScroll } from "@/lib/scroll";
import { createSpring } from "@/lib/spring";

const DESKTOP = "(min-width: 1201px)";
/** How long the page crossfade can run (matches the 0.9s in styles/14-scroll-and-large-screens.css); the pill stays on the clicked link at least this long. */
const TRANSITION_MS = 900;
type PillKey = "x" | "y" | "w" | "s" | "o";
type PillPose = Record<PillKey, number>;

/** The top-level link a hovered or focused element belongs to: itself, or the link of the drop-down group it sits in. */
const topLink = (el: Element) => el.closest(".navgroup")?.querySelector(".navlink") ?? el.closest(".navlink");

/**
 * Client shell: scroll state, mobile drawer, and the desktop nav hover.
 *
 * The nav highlight is ONE pill with a "parked" resting pose: below and to the left of the first link,
 * small (40%) and invisible. On first hover it springs up from there to the hovered link, growing and
 * fading in; moving to another link slides it across; leaving sends it back to the parked pose. Every
 * movement is the same spring, and it can be interrupted at any moment without a jolt.
 */
export function HeaderShell({ brand, nav, ctas }: { brand: ReactNode; nav: ReactNode; ctas: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [veil, setVeil] = useState(false);
  const navigating = useRef(false);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const pill = useRef<{
    spring: ReturnType<typeof createSpring<PillKey>>;
    parked: () => PillPose;
    hovered: (a: HTMLElement) => PillPose;
    link: HTMLElement | null;
  } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const unlock = lockScroll(); // freezes the page behind the open menu (also stops the smooth-scroll engine)
    return () => {
      document.removeEventListener("keydown", onKey);
      unlock();
    };
  }, [open]);

  useEffect(() => {
    const navEl = navRef.current;
    const pillEl = pillRef.current;
    if (!navEl || !pillEl) return;

    const firstLink = () => navEl.querySelector<HTMLElement>(".navlink");
    // a link's left edge inside the nav (links in a drop-down group are measured from the nav, not from their group)
    const left = (a: HTMLElement) => a.getBoundingClientRect().left - navEl.getBoundingClientRect().left;
    const parked = (): PillPose => {
      const first = firstLink();
      const h = first?.offsetHeight ?? 40;
      return { x: first ? left(first) : 0, y: h * 1.35, w: first?.offsetWidth ?? 80, s: 0.4, o: 0 };
    };
    const hovered = (a: HTMLElement): PillPose => ({ x: left(a), y: 0, w: a.offsetWidth, s: 1, o: 1 });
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

  // The page crossfade puts an overlay over the header, so the browser reports the pointer as having left the nav and the
  // pill would park itself (bottom left) while the old page is still on screen. After a click it stays on the clicked link
  // until the crossfade is done, then follows the pointer again.
  const holdWhileNavigating = () => {
    navigating.current = true;
    setVeil(false); // the page blur goes at once, not after the pointer moves away
    window.setTimeout(() => {
      navigating.current = false;
      const navEl = navRef.current;
      if (navEl && !navEl.matches(":hover") && !navEl.contains(document.activeElement)) highlight(null);
    }, TRANSITION_MS);
  };

  /** Send the pill to link `a`, or back to its parked pose when `a` is null. */
  const highlight = (a: Element | null) => {
    const navEl = navRef.current;
    const p = pill.current;
    if (!navEl || !p || (navigating.current && !a)) return;
    navEl.querySelectorAll(".navlink.is-hot").forEach((x) => x.classList.remove("is-hot"));
    const link = a && window.matchMedia(DESKTOP).matches ? (a as HTMLElement) : null;
    p.link = link;
    const target = link ? p.hovered(link) : p.parked();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) p.spring.jump(target);
    else p.spring.to(target);
    link?.classList.add("is-hot");
    setVeil(!!link && !navigating.current);
  };

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}${open ? " header--open" : ""}${veil ? " header--veil" : ""}`}>
      {/* Blurs and dims the page behind the header: while a nav link is hovered (desktop) or the menu is open (mobile) */}
      <div className="header__veil" aria-hidden="true" onClick={() => setOpen(false)} />
      <div className="header__bar">
        {brand}
        <div className="header__panel" id="mobile-menu" data-lenis-prevent onClick={() => setOpen(false)}>
          <nav
            className="header__nav"
            aria-label="Primary"
            ref={navRef}
            onPointerOver={(e) => e.pointerType === "mouse" && highlight(topLink(e.target as Element))}
            onPointerLeave={() => highlight(null)}
            onFocus={(e) => highlight(topLink(e.target as Element))}
            onBlur={() => highlight(null)}
            onClick={(e) => {
              if ((e.target as Element).closest("a")) holdWhileNavigating();
            }}
          >
            <span className="header__pill" ref={pillRef} aria-hidden="true" />
            {nav}
          </nav>
          <div className="header__ctas">{ctas}</div>
        </div>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
