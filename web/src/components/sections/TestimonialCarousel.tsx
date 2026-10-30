"use client";

import Image from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import { useEffect, useRef, useState } from "react";
import { SignalNetwork } from "@/components/ui/SignalNetwork";
import { track } from "@/lib/analytics/track";
import type { Testimonial, TestimonialsSection } from "@/types/content";

const AUTOPLAY_MS = 6000;
const DRAG_THRESHOLD = 40; // px before a drag becomes a swipe
const WHEEL_THRESHOLD = 40; // horizontal trackpad delta before stepping
const STEP_PX = 250; // roughly one card pitch, to turn a long drag into several steps
const LOOP_FROM = 4; // with fewer reviews than this there is nothing to scroll, so show a static row

const mod = (a: number, n: number) => ((a % n) + n) % n;
// Size hierarchy by slot: the leftmost card is the largest, then the middle, then the right.
// Slot 0 = leftmost visible card. Slots beyond the three visible ones keep a sensible size so a card
// entering from the right grows into slot 2 and one leaving on the left fades out at full size.
const slotScale = (j: number) => (j <= 0 ? 1 : j === 1 ? 0.9 : j === 2 ? 0.8 : 0.72);
const GROUP = slotScale(0) + slotScale(1) + slotScale(2); // total width of the three visible cards, in card widths

/**
 * Horizontal offset and scale for slot j. Offsets are returned as a number of (largest) card widths
 * plus a number of gaps, so CSS can resolve both against the real container size and the VISUAL gap
 * between neighbouring cards stays constant even though they are different sizes. The group of three
 * is centred.
 */
function slotLayout(j: number) {
  let widths = 0; // widths of the cards between slot 0's left edge and this card's left edge
  if (j >= 0) for (let i = 0; i < j; i++) widths += slotScale(i);
  else for (let i = j; i <= -1; i++) widths -= slotScale(i);
  const centre = widths + slotScale(j) / 2;
  return { xw: centre - GROUP / 2, xg: j - 1, sc: slotScale(j) };
}
const SLOT0 = slotLayout(0);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

function ReviewCard({ t }: { t: Testimonial }) {
  return (
    <figure className="review">
      <div className="review__inner">
        <figcaption className="review__who">
          {t.avatar ? (
            <Image src={t.avatar.url} alt="" width={44} height={44} className="review__avatar" />
          ) : (
            <span className="review__avatar review__avatar--initials" aria-hidden="true">
              {initials(t.name)}
            </span>
          )}
          <span>
            <strong>{t.name}</strong>
            <small>{t.role}</small>
          </span>
        </figcaption>
        <blockquote>
          {t.quote.split(" ").map((w, i) => (
            <span key={i}>
              {i > 0 && " "}
              <span className="qw" style={{ "--w": i } as React.CSSProperties}>
                {w}
              </span>
            </span>
          ))}
        </blockquote>
        <p className="review__org">{t.organisation}</p>
      </div>
    </figure>
  );
}

/**
 * Endless carousel showing three cards (one on narrow screens). `pos` is the index of the leftmost
 * visible card and grows without bound; the item shown in slot j is `items[(pos + j) mod n]`.
 * Cards are keyed by absolute position, so they slide off one edge and in from the other and nothing
 * ever jumps across the track. Positions come from CSS (see globals.css); only transforms animate.
 */
export function TestimonialCarousel({ heading, items }: Omit<TestimonialsSection, "__component">) {
  const n = items.length;
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const trackEl = useRef<HTMLDivElement>(null);
  const suppressClick = useRef(false);
  const [pos, setPos] = useState(0);
  const posRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false); // quotes start writing in once the section has been in view
  const loop = n >= LOOP_FROM;

  useEffect(() => {
    if (reducedMotion()) setPaused(true); // reduced-motion visitors start paused and can press play
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const step = (delta: number) => {
    const next = posRef.current + delta;
    posRef.current = next;
    setPos(next);
    const i = mod(next, n);
    track("carousel_change", { carousel_id: "reviews", item_index: i, item_id: items[i]?.name });
  };
  const goToIndex = (i: number) => {
    let delta = i - mod(posRef.current, n);
    if (delta > n / 2) delta -= n;
    if (delta < -n / 2) delta += n;
    if (delta) step(delta);
  };

  useEffect(() => {
    const vp = viewport.current;
    const tr = trackEl.current;
    const rootEl = root.current;
    if (!loop || !vp || !tr || !rootEl) return;

    // --- pointer parallax on the background network (desktop mouse only)
    const onRootMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reducedMotion()) return;
      const r = rootEl.getBoundingClientRect();
      rootEl.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      rootEl.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onRootLeave = () => {
      rootEl.style.setProperty("--px", "0");
      rootEl.style.setProperty("--py", "0");
    };
    rootEl.addEventListener("pointermove", onRootMove);
    rootEl.addEventListener("pointerleave", onRootLeave);

    // --- drag / swipe (mouse + touch). Vertical page scroll stays with the browser via touch-action.
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dragging = false;
    let pointerId: number | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      pointerId = e.pointerId;
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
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
      tr.style.setProperty("--drag", `${dx}px`);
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
      suppressClick.current = true;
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
      rootEl.removeEventListener("pointermove", onRootMove);
      rootEl.removeEventListener("pointerleave", onRootLeave);
      vp.removeEventListener("pointerdown", onDown);
      vp.removeEventListener("pointermove", onMove);
      vp.removeEventListener("pointerup", end);
      vp.removeEventListener("pointercancel", end);
      vp.removeEventListener("wheel", onWheel);
    };
    // step only touches refs and stable setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loop, n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  if (!loop) {
    return (
      <section className="reviews" aria-labelledby="reviews-h">
        <SignalNetwork pulse={0} />
        <h2 id="reviews-h" className="reviews__title">
          <WordReveal text={heading} />
        </h2>
        <ul className="reviews__static">
          {items.map((t, i) => (
            <li key={t.name} style={{ "--k": i, "--rj": i } as React.CSSProperties}>
              <ReviewCard t={t} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const slotStyle = (j: number, k: number) => {
    const l = slotLayout(j);
    return { "--xw": l.xw, "--xg": l.xg, "--sc": l.sc, "--k": k, "--rj": Math.max(0, Math.min(2, j)) } as React.CSSProperties;
  };

  // Slots -2 … n+1 so cards are already waiting just outside both edges. Real (readable) cards are j = 0 … n-1.
  const jMax = Math.max(n + 1, 6);
  const slots = Array.from({ length: jMax + 3 }, (_, idx) => idx - 2).map((j) => ({ j, k: pos + j }));
  const active = mod(pos, n);

  return (
    <section
      ref={root}
      className={`reviews${paused ? " is-paused" : ""}${seen ? " is-seen" : ""}`}
      aria-roledescription="carousel"
      aria-labelledby="reviews-h"
      style={{ "--x0w": SLOT0.xw, "--x0g": SLOT0.xg } as React.CSSProperties}
    >
      <SignalNetwork pulse={pos} />

      <h2 id="reviews-h" className="reviews__title">
        <WordReveal text={heading} />
      </h2>

      <div
        className="reviews__viewport"
        ref={viewport}
        tabIndex={0}
        aria-label="Testimonials. Use the left and right arrow keys to move."
        onKeyDown={onKey}
      >
        <div className="reviews__track" ref={trackEl}>
          {slots.map(({ j, k }) => {
            const i = mod(k, n);
            const real = j >= 0 && j < n;
            return (
              <div
                key={k}
                className="review-slot"
                data-j={j}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                aria-hidden={!real || undefined}
                inert={!real || undefined}
                style={slotStyle(j, i)}
                onClick={() => j !== 0 && !suppressClick.current && step(j)}
              >
                <ReviewCard t={items[i]} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="dots dots--progress" role="tablist" aria-label="Choose testimonial">
        {items.map((t, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Show testimonials starting from ${t.name}`}
            className={i === active ? "is-active" : ""}
            onClick={() => goToIndex(i)}
          >
            {i === active && (
              <i
                key={pos}
                style={{ "--autoplay": `${AUTOPLAY_MS}ms` } as React.CSSProperties}
                onAnimationEnd={() => !paused && step(1)}
              />
            )}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="reviews__play"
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
    </section>
  );
}
