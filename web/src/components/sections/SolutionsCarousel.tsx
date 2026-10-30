"use client";

import Image from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RippleGrid } from "@/components/ui/RippleGrid";
import { track } from "@/lib/analytics/track";
import type { SolutionsSection } from "@/types/content";

const DRAG_THRESHOLD = 40; // px before a drag becomes a swipe
const WHEEL_THRESHOLD = 40; // horizontal trackpad delta before stepping
const STEP_PX = 240; // roughly one card pitch, to turn a long drag into several steps
const SLOTS = 5; // cards rendered each side of the active one, so the loop never shows a gap
const AUTOPLAY_MS = 5000;
const TILT_MAX = 7; // degrees

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const mod = (a: number, n: number) => ((a % n) + n) % n;

const RATIO = 0.8; // each step away from the active card is 80% the size of the one before

/**
 * Size and offset of the card at signed distance `d` from the active card.
 * Scale shrinks geometrically (1, .8, .64, .51 …). Offset is expressed as a fraction of the card
 * width (`xw`) plus a number of gaps (`xg`), so CSS can resolve the real width (it depends on the
 * container) while keeping a constant visual gap between every pair of cards.
 */
function layoutFor(d: number) {
  const k = Math.abs(d);
  if (k === 0) return { xw: 0, xg: 0, sc: 1, o: 1 };
  let between = 0; // widths of the cards sitting between the active card and this one
  for (let j = 1; j < k; j++) between += RATIO ** j;
  const sign = Math.sign(d);
  return {
    xw: sign * (0.5 + between + RATIO ** k / 2),
    xg: sign * k,
    sc: RATIO ** k,
    o: k <= 1 ? 1 : Math.max(0.35, 1 - 0.2 * (k - 1)),
  };
}

/**
 * Endless carousel. `pos` is an ever-growing integer (it can go negative); the active item is
 * `pos mod n`. Cards are keyed by their absolute position `k = pos + d`, so as you move, cards
 * enter at one far edge and leave at the other. Nothing ever jumps across the track.
 * Every card has the same layout size; only transforms animate (see globals.css).
 */
export function SolutionsCarousel({ heading, intro, items }: Omit<SolutionsSection, "__component">) {
  const n = items.length;
  const loop = n >= 3;
  const [pos, setPos] = useState(Math.min(2, n - 1));
  const posRef = useRef(pos);
  const viewport = useRef<HTMLDivElement>(null);
  const trackEl = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const suppressClick = useRef(false);
  const [paused, setPaused] = useState(false);
  const active = mod(pos, n);

  // Visitors who prefer reduced motion start paused (they can press play).
  useEffect(() => {
    if (reducedMotion()) setPaused(true);
  }, []);

  const setPosition = (next: number) => {
    const clamped = loop ? next : Math.max(0, Math.min(n - 1, next));
    if (clamped === posRef.current) return;
    posRef.current = clamped;
    setPos(clamped);
    const i = mod(clamped, n);
    track("carousel_change", { carousel_id: "solutions", item_index: i, item_id: items[i]?.title });
  };
  const step = (delta: number) => setPosition(posRef.current + delta);
  /** Jump to an item by the shortest way round. */
  const goToIndex = (i: number) => {
    let delta = i - mod(posRef.current, n);
    if (loop) {
      if (delta > n / 2) delta -= n;
      if (delta < -n / 2) delta += n;
    }
    step(delta);
  };

  useEffect(() => {
    const vp = viewport.current;
    const tr = trackEl.current;
    if (!vp || !tr) return;

    // --- pointer drag / swipe (mouse + touch). Vertical page scroll is left to the browser via touch-action.
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dragging = false;
    let pointerId: number | null = null;
    let tilted: HTMLElement | null = null;
    const resetTilt = () => {
      if (!tilted) return;
      tilted.style.removeProperty("--rx");
      tilted.style.removeProperty("--ry");
      tilted.classList.remove("is-tilting");
      tilted = null;
    };

    // --- pointer parallax: background and cards drift a little with the cursor, at different depths
    const rootEl = root.current;
    const onRootMove = (e: PointerEvent) => {
      if (!rootEl || e.pointerType !== "mouse" || reducedMotion()) return;
      const r = rootEl.getBoundingClientRect();
      rootEl.style.setProperty("--px", String(((e.clientX - r.left) / r.width - 0.5).toFixed(3)));
      rootEl.style.setProperty("--py", String(((e.clientY - r.top) / r.height - 0.5).toFixed(3)));
    };
    const onRootLeave = () => {
      rootEl?.style.setProperty("--px", "0");
      rootEl?.style.setProperty("--py", "0");
      resetTilt();
    };
    rootEl?.addEventListener("pointermove", onRootMove);
    rootEl?.addEventListener("pointerleave", onRootLeave);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      pointerId = e.pointerId;
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      // mouse only: cursor spotlight on any card, 3D tilt on the active card
      if (e.pointerType === "mouse") {
        const card = (e.target as Element).closest<HTMLElement>(".solution");
        if (card) {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${px * 100}%`);
          card.style.setProperty("--my", `${py * 100}%`);
          if (card.classList.contains("is-active") && !reducedMotion()) {
            card.style.setProperty("--ry", `${(px - 0.5) * 2 * TILT_MAX}deg`);
            card.style.setProperty("--rx", `${-(py - 0.5) * 2 * TILT_MAX}deg`);
            card.classList.add("is-tilting");
            tilted = card;
          } else resetTilt();
        } else resetTilt();
      }
      if (pointerId !== e.pointerId) return;
      const mx = e.clientX - startX;
      const my = e.clientY - startY;
      if (!dragging) {
        if (Math.abs(mx) < 6 || Math.abs(mx) < Math.abs(my)) return;
        dragging = true;
        try {
          vp.setPointerCapture(e.pointerId);
        } catch {
          /* pointer already released: the drag still works without capture */
        }
        tr.classList.add("is-dragging");
      }
      dx = mx;
      const atEdge = !loop && ((posRef.current === 0 && dx > 0) || (posRef.current === n - 1 && dx < 0));
      tr.style.setProperty("--drag", `${atEdge ? dx * 0.3 : dx}px`);
    };
    const end = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (!dragging) return;
      dragging = false;
      tr.classList.remove("is-dragging");
      tr.style.setProperty("--drag", "0px");
      if (Math.abs(dx) > DRAG_THRESHOLD) {
        const steps = Math.max(1, Math.round(Math.abs(dx) / STEP_PX));
        step(dx < 0 ? steps : -steps);
      }
      suppressClick.current = true; // swallow the click that follows a drag
      setTimeout(() => (suppressClick.current = false), 0);
    };

    // --- horizontal trackpad / shift+wheel. Vertical wheel still scrolls the page.
    let acc = 0;
    let locked = false;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (locked) return;
      acc += e.deltaX;
      if (Math.abs(acc) > WHEEL_THRESHOLD) {
        step(acc > 0 ? 1 : -1);
        acc = 0;
        locked = true;
        setTimeout(() => (locked = false), 450);
      }
    };

    vp.addEventListener("pointerdown", onDown);
    vp.addEventListener("pointermove", onMove);
    vp.addEventListener("pointerup", end);
    vp.addEventListener("pointercancel", end);
    vp.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      rootEl?.removeEventListener("pointermove", onRootMove);
      rootEl?.removeEventListener("pointerleave", onRootLeave);
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", end);
      vp.removeEventListener("pointercancel", end);
      vp.removeEventListener("wheel", onWheel);
    };
    // step/setPosition only touch refs and stable setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, loop]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  const cardStyle = (d: number) => {
    const l = layoutFor(d);
    return { "--xw": l.xw, "--xg": l.xg, "--sc": l.sc, "--o": l.o, "--z": 10 - Math.abs(d) } as React.CSSProperties;
  };

  // Slots to render: absolute positions k = pos + d. Without a loop (n < 3) just the items themselves.
  const dMin = -Math.floor((n - 1) / 2);
  const dMax = n - 1 + dMin; // exactly n consecutive d values are "real" (screen-reader visible)
  const slots = loop
    ? Array.from({ length: SLOTS * 2 + 1 }, (_, j) => j - SLOTS).map((d) => ({ d, k: pos + d }))
    : items.map((_, i) => ({ d: i - pos, k: i }));

  const bgImages = Array.from(new Map(items.map((it) => [it.image.url, it.image])).values());
  const activeBg = items[active]?.image.url;

  return (
    <section className="section section--tight section--soft" id="solutions" aria-labelledby="solutions-h">
      <h2 id="solutions-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <p className="lede">{intro}</p>

      <div
        ref={root}
        className={`solutions${paused ? " is-paused" : ""}`}
        aria-roledescription="carousel"
        aria-label="Solutions"
        onKeyDown={onKey}
      >
        {/* One photo behind the whole row, as in the design. If editors give cards different photos the background
            crossfades to the active card's photo; cards sharing a photo share one layer. */}
        <div className="solutions__bg" aria-hidden="true">
          {bgImages.map((img) => (
            <Image key={img.url} src={img.url} alt="" fill sizes="100vw" className={img.url === activeBg ? "is-active" : ""} />
          ))}
        </div>

        <RippleGrid pulse={pos} />

        <div className="solutions__viewport" ref={viewport}>
          <div className="solutions__track" ref={trackEl}>
            {slots.map(({ d, k }) => {
              const i = mod(k, n);
              const it = items[i];
              const isActive = d === 0;
              const real = !loop || (d >= dMin && d <= dMax);
              const far = Math.abs(d) > SLOTS - 2;
              return (
                <article
                  key={k}
                  className={`solution${isActive ? " is-active" : ""}${far ? " is-far" : ""}`}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}`}
                  aria-hidden={!real || undefined}
                  inert={!real || undefined}
                  style={cardStyle(d)}
                  onClick={() => !suppressClick.current && !isActive && step(d)}
                >
                  <h3>
                    {isActive ? (
                      it.title
                    ) : (
                      <button type="button" onClick={(e) => (e.stopPropagation(), step(d))} className="solution__pick">
                        {it.title}
                      </button>
                    )}
                  </h3>
                  <div className="solution__body">
                    <p className="solution__sum" aria-hidden={isActive}>
                      {it.summary}
                    </p>
                    <p className="solution__desc" aria-hidden={!isActive}>
                      {it.description}
                    </p>
                  </div>
                  {it.link && (
                    <Link
                      href={it.link.url}
                      className="solution__link"
                      tabIndex={isActive ? 0 : -1}
                      aria-hidden={!isActive}
                      data-track="cta"
                      data-track-id={it.link.trackingId ?? it.link.label}
                      data-track-location="solutions"
                    >
                      {it.link.label}
                      <span className="solution__go" aria-hidden="true">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className="dots dots--progress" role="tablist" aria-label="Choose solution">
          {items.map((it, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={it.title}
              className={i === active ? "is-active" : ""}
              onClick={() => goToIndex(i)}
            >
              {/* The active dot fills over the autoplay interval; when it finishes the carousel advances. */}
              {i === active && loop && (
                <i
                  key={pos}
                  style={{ "--autoplay": `${AUTOPLAY_MS}ms` } as React.CSSProperties}
                  onAnimationEnd={() => !paused && step(1)}
                />
              )}
            </button>
          ))}
        </div>

        {loop && (
          <button
            type="button"
            className="solutions__play"
            aria-pressed={!paused}
            aria-label={paused ? "Start automatic sliding" : "Pause automatic sliding"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 1l9 5-9 5z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 1h3v10H2zM7 1h3v10H7z" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>
    </section>
  );
}
