"use client";

import { useEffect, useRef, useState } from "react";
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
  const [expanded, setExpanded] = useState(false);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const shot = shots[current];

  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setExpanded(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [expanded]);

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
        <button type="button" className="pgal__expand" aria-label="Expand image" onClick={() => setExpanded(true)}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 2h5v5M12 6l4-4M7 16H2v-5M6 12l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {expanded && (
        <div
          className="pgal__light"
          role="dialog"
          aria-modal="true"
          aria-label={shot.title ?? "Screenshot"}
          onClick={(e) => { if (e.target === e.currentTarget) setExpanded(false); }}
        >
          <button type="button" className="pgal__light__close" onClick={() => setExpanded(false)} aria-label="Close">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="pgal__light__frame">
            <SiteImage src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="100vw" />
          </div>
          {shot.title && <p className="pgal__light__cap">{shot.title}{shot.caption ? ` — ${shot.caption}` : ""}</p>}
        </div>
      )}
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
