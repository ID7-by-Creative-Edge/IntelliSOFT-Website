"use client";

import { useRef, useState } from "react";
import SiteImage from "@/components/ui/SiteImage";
import { track } from "@/lib/analytics/track";
import type { Media } from "@/types/content";

const SWIPE = 40; // px of sideways drag before it counts as a swipe

/**
 * The picture carousel at the top of a case study. Slides glide with the site's spring easing; arrows, dots, the keyboard
 * and swiping all work. With a single picture it is just a framed image (no controls).
 */
export function CaseGallery({ images, caption, slug }: { images: Media[]; caption?: string | null; slug: string }) {
  const [i, setI] = useState(0);
  const start = useRef<number | null>(null);
  const many = images.length > 1;

  const go = (next: number) => {
    const n = (next + images.length) % images.length;
    setI(n);
    track("carousel_change", { carousel_id: `case_${slug}`, item_index: n });
  };

  return (
    <section className="gal" aria-roledescription="carousel" aria-label="Project images">
      <div className="gal__frame">
        <div
          className="gal__view"
          onKeyDown={(e) => {
            if (!many) return;
            if (e.key === "ArrowRight") go(i + 1);
            if (e.key === "ArrowLeft") go(i - 1);
          }}
          onPointerDown={(e) => (start.current = e.clientX)}
          onPointerUp={(e) => {
            if (start.current !== null && many) {
              const dx = e.clientX - start.current;
              if (Math.abs(dx) > SWIPE) go(dx < 0 ? i + 1 : i - 1);
            }
            start.current = null;
          }}
          tabIndex={many ? 0 : undefined}
        >
          <div className="gal__track" style={{ transform: `translateX(${-i * 100}%)` }}>
            {images.map((img, k) => (
              <div
                key={img.url}
                className="gal__slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} of ${images.length}`}
                aria-hidden={k !== i}
              >
                <SiteImage
                  src={img.url}
                  alt={img.alternativeText ?? ""}
                  fill
                  priority={k === 0}
                  sizes="(max-width: 1000px) 100vw, 1720px"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

        {many && (
          <div className="gal__bar">
            <div className="gal__arrows">
              <button type="button" className="gal__btn" aria-label="Previous image" onClick={() => go(i - 1)}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M11 4 6 9l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button type="button" className="gal__btn" aria-label="Next image" onClick={() => go(i + 1)}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="m7 4 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <div className="gal__dots" role="tablist" aria-label="Choose image">
              {images.map((img, k) => (
                <button
                  key={img.url}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  aria-label={`Image ${k + 1}`}
                  className={k === i ? "is-active" : ""}
                  onClick={() => go(k)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      {caption && <p className="gal__caption">{caption}</p>}
    </section>
  );
}
