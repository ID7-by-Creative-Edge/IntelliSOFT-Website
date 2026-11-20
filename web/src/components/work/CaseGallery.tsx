"use client";

import { useRef, useState } from "react";
import SiteImage from "@/components/ui/SiteImage";
import { track } from "@/lib/analytics/track";
import type { Media } from "@/types/content";

const SWIPE = 40; // px of sideways drag before it counts as a swipe
const WIDEST_FRAME = 1720 / 520; // the banner shape used for wide artwork and photos
const MIXED_FRAME = 2.2; // photos of different shapes: a frame in the middle of the usual range, so none is squeezed into a thin strip
const TALLEST_FRAME = 2; // screenshots are shown in a frame no taller than this

/** The frame fits the pictures when they all share one shape (screenshots); mixed or unmeasured pictures use a middle shape. */
function frameRatio(images: Media[]) {
  const [first] = images;
  const same = images.every((img) => img.width && img.height && img.width * first.height! === img.height * first.width!);
  if (!same || !first.width || !first.height) return MIXED_FRAME;
  return Math.min(WIDEST_FRAME, Math.max(TALLEST_FRAME, first.width / first.height));
}

/**
 * One picture, never cropped. The frame is capped to the viewport's height (see .gal__view), so it can be wider than the
 * picture: a blurred, enlarged copy of the picture fills the sides, and is hidden when the picture fits exactly.
 */
function SlidePicture({ img, priority }: { img: Media; priority: boolean }) {
  return (
    <>
      <SiteImage src={img.url} alt="" fill sizes="30vw" loading="eager" draggable={false} className="gal__backdrop" aria-hidden="true" />
      <SiteImage
        src={img.url}
        alt={img.alternativeText ?? ""}
        fill
        priority={priority}
        loading="eager"
        sizes="(max-width: 1000px) 100vw, 1720px"
        draggable={false}
      />
    </>
  );
}

/**
 * The picture carousel at the top of a case study. Slides glide with the site's spring easing; arrows, dots, the keyboard
 * and swiping all work. With a single picture it is just a framed image (no controls).
 */
export function CaseGallery({ images, caption, slug }: { images: Media[]; caption?: string | null; slug: string }) {
  const [i, setI] = useState(0);
  const start = useRef<number | null>(null);
  const many = images.length > 1;
  const frame = frameRatio(images);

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
          style={{ aspectRatio: frame }}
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
                <SlidePicture img={img} priority={k === 0} />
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
