"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowIcon } from "./HeroSlider";

const AUTOPLAY_MS = 7000;

/**
 * The slides of the home page feature banner. The slides themselves are rendered on the server and arrive as
 * `slides`; this only decides which one is showing. Slides sit stacked in one grid cell and cross over with CSS
 * (see `.feature__slide`), so the banner never changes height. The active dot fills and, when it completes, the next
 * slide shows; pausing, keyboard focus or an open video stops that fill.
 */
export function FeatureSlides({ slides, labels }: { slides: ReactNode[]; labels: string[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); // press play to start
  }, []);

  const step = (by: number) => setActive((i) => (i + by + count) % count);

  return (
    <>
      <div className="feature__slides">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`feature__slide${i === active ? " is-active" : ""}`}
            aria-hidden={i !== active || undefined}
            inert={i !== active || undefined}
          >
            {slide}
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className={`feature__controls${paused ? " is-paused" : ""}`}>
          <div className="hero__arrows feature__arrows">
            <span className="hero__arrow-slot hero__arrow-slot--prev">
              <button type="button" aria-label="Previous project" onClick={() => step(-1)}>
                <ArrowIcon dir="left" />
              </button>
            </span>
            <span className="hero__arrow-slot hero__arrow-slot--next">
              <button type="button" aria-label="Next project" onClick={() => step(1)}>
                <ArrowIcon dir="right" />
              </button>
            </span>
          </div>
          <div className="dots dots--progress" role="tablist" aria-label="Choose project">
            {labels.map((label, i) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show ${label}`}
                className={i === active ? "is-active" : ""}
                onClick={() => setActive(i)}
              >
                {i === active && (
                  <i
                    key={active}
                    style={{ "--autoplay": `${AUTOPLAY_MS}ms` } as CSSProperties}
                    onAnimationEnd={() => !paused && step(1)}
                  />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="feature__play"
            aria-pressed={!paused}
            aria-label={paused ? "Start automatic sliding" : "Pause automatic sliding"}
            onClick={() => setPaused((p) => !p)}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d={paused ? "M2 1l9 5-9 5z" : "M2 1h3v10H2zM7 1h3v10H7z"} fill="currentColor" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
