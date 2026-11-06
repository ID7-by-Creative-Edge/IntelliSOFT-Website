"use client";

import Image from "@/components/ui/SiteImage";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics/track";
import type { HeroSliderSection } from "@/types/content";

const INTERVAL = 7000;

/** Splits text into words that animate in one after another each time their slide becomes active (CSS, see .hw). */
function HeroWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, k) => (
        <span key={k}>
          {k > 0 && " "}
          <span className="hw" style={{ "--w": k } as React.CSSProperties}>
            {w}
          </span>
        </span>
      ))}
    </>
  );
}

const ARROW_PATH = { left: "M15 9H3M8 4 3 9l5 5", right: "M3 9h12M10 4l5 5-5 5" } as const;

/** One arrow that travels to the far end of its button on hover (see .hero__arrows in globals.css). */
export function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg className={`hero__arrow hero__arrow--${dir}`} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d={ARROW_PATH[dir]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeroSlider({ slides }: Pick<HeroSliderSection, "slides">) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (next: number, user = true) => {
      const i = (next + slides.length) % slides.length;
      setIndex(i);
      if (user) track("carousel_change", { carousel_id: "hero", item_index: i });
    },
    [slides.length],
  );

  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const t = setTimeout(() => go(index + 1, false), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, reduced, slides.length, go]);

  return (
    <section
      ref={root}
      className="hero"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={i}
          className={`hero__slide${i === index ? " is-active" : ""}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${slides.length}`}
          aria-hidden={i !== index}
        >
          <Image
            src={s.image.url}
            alt={s.image.alternativeText ?? ""}
            fill
            sizes="100vw"
            priority={i === 0}
            className="hero__img"
          />
          <div className="hero__shade" />
          <div className="hero__content">
            {i === index ? <h1 className="hero__title"><HeroWords text={s.heading} /></h1> : <p className="hero__title" aria-hidden="true">{s.heading}</p>}
            <div className="hero__body">
              {s.body.split("\n\n").map((p, k) => (
                <p key={k}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <div className="hero__arrows">
            <span className="hero__arrow-slot hero__arrow-slot--prev">
              <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)}>
                <ArrowIcon dir="left" />
              </button>
            </span>
            <span className="hero__arrow-slot hero__arrow-slot--next">
              <button type="button" aria-label="Next slide" onClick={() => go(index + 1)}>
                <ArrowIcon dir="right" />
              </button>
            </span>
          </div>
          <div className="dots dots--hero" role="tablist" aria-label="Choose slide">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                className={i === index ? "is-active" : ""}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
