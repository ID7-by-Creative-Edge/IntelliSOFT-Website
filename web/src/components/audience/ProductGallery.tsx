"use client";

import { useRef, useState } from "react";
import SiteImage from "@/components/ui/SiteImage";

export interface GalleryShot {
  src: string;
  alt: string;
  width: number;
  height: number;
  title?: string | null;
  caption?: string | null;
}

const ratioOf = (shot: GalleryShot) => shot.width / shot.height;

/** One large screenshot, shown whole, with a numbered thumbnail for each of the others. Arrow keys move between them. */
export function ProductGallery({ shots }: { shots: GalleryShot[] }) {
  const [current, setCurrent] = useState(0);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const shot = shots[current];

  function select(index: number) {
    setCurrent(index);
    thumbs.current[index]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const step =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    select((current + step + shots.length) % shots.length);
  }

  return (
    <div
      className="pgal"
      style={
        { "--ratio": Math.max(...shots.map(ratioOf)) } as React.CSSProperties
      }
    >
      <div
        className="pgal__stage"
        style={{ "--current": ratioOf(shot) } as React.CSSProperties}
      >
        {shots.map((s, i) => (
          <SiteImage
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            sizes="(max-width: 1180px) 92vw, 1100px"
            loading="eager"
            fetchPriority={i === 0 ? "high" : "auto"}
            className={i === current ? "is-current" : undefined}
            aria-hidden={i !== current}
          />
        ))}
      </div>
      <div className="pgal__side">
        <p className="pgal__cap" aria-live="polite">
          {/* a new key makes the text fade in again whenever the screenshot changes */}
          <span key={current} className="pgal__capin">
            <strong>
              {current + 1} of {shots.length}
              {shot.title ? `: ${shot.title}.` : "."}
            </strong>{" "}
            {shot.caption}
          </span>
        </p>
        {shots.length > 1 && (
          <div
            className="pgal__row"
            role="group"
            aria-label="Product screenshots"
            onKeyDown={onKeyDown}
          >
            {shots.map((s, i) => (
              <button
                key={s.src}
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                type="button"
                className="pgal__thumb"
                aria-current={i === current}
                aria-label={s.title ?? `Screenshot ${i + 1}`}
                onClick={() => setCurrent(i)}
              >
                <span className="pgal__preview">
                  <SiteImage src={s.src} alt="" fill sizes="240px" />
                </span>
                <span className="pgal__label">
                  <em>{i + 1}</em>
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
