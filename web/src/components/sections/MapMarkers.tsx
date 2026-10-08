"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowRight";

export interface Marker {
  name: string;
  hq: boolean;
  /** Position as a percentage of the map. */
  x: number;
  y: number;
  eyebrow: string | null;
  text: string | null;
  address: string | null;
  linkLabel: string | null;
  linkUrl: string | null;
}

/**
 * The interactive layer of the locations map: a dot for each country and the card that goes with the current one.
 * The card starts on headquarters and follows hover, focus or tap. The map (`children`) is drawn on the server.
 */
export function MapMarkers({
  markers,
  legend,
  stat,
  ratio,
  children,
}: {
  markers: Marker[];
  legend: string | null;
  stat: { value: string; label: string | null; caption: string | null } | null;
  ratio: string;
  children: React.ReactNode;
}) {
  const home = Math.max(0, markers.findIndex((m) => m.hq));
  const [active, setActive] = useState(home);
  const current = markers[active] ?? markers[0];

  return (
    <div className="wmap__frame reveal" onMouseLeave={() => setActive(home)}>
      <div className="wmap__stage" style={{ aspectRatio: ratio }}>
        {children}
        <ul className="wmap__dots">
          {markers.map((m, i) => (
            <li key={m.name} style={{ left: `${m.x}%`, top: `${m.y}%`, zIndex: i === active ? 2 : 1 }}>
              <button
                type="button"
                className={`wmap__dot${m.hq ? " is-hq" : ""}${i === active ? " is-active" : ""}`}
                style={{ "--d": `${(i % 6) * 0.35}s` } as React.CSSProperties}
                aria-label={m.hq ? `${m.name}, headquarters` : m.name}
                aria-pressed={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="wmap__ring" aria-hidden="true" />
                <span className="wmap__core" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="wmap__info">
        {current && (
          <article
            key={current.name}
            className={`wmap__card${current.x > 68 ? " is-left" : ""}`}
            style={{ "--x": current.x, "--y": current.y } as React.CSSProperties}
            aria-live="polite"
          >
            {(current.eyebrow || current.hq) && <p className="wmap__eyebrow">{current.eyebrow ?? "Headquarters"}</p>}
            <h3 className="wmap__place">
              <span className={`wmap__pin${current.hq ? "" : " is-plain"}`} aria-hidden="true" />
              {current.name}
            </h3>
            {current.text && <p className="wmap__text">{current.text}</p>}
            {current.address && <p className="wmap__addr">{current.address}</p>}
            {current.linkLabel && current.linkUrl && (
              <Link href={current.linkUrl} className="wmap__go" data-track="map" data-track-id={current.name} data-track-location="home_map">
                {current.linkLabel}
                <ArrowRight size={13} />
              </Link>
            )}
          </article>
        )}

        {(legend || stat) && (
          <div className="wmap__key">
            {legend && (
              <p className="wmap__legend">
                <span aria-hidden="true" />
                {legend}
              </p>
            )}
            {stat && (
              <p className="wmap__stat">
                <span className="wmap__statv">{stat.value}</span>
                <span className="wmap__statl">
                  {stat.label}
                  {stat.caption && <b>{stat.caption}</b>}
                </span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
