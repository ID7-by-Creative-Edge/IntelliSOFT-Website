"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Globe, type GlobePoint } from "@/components/ui/Globe";

export interface Place extends GlobePoint {
  eyebrow: string | null;
  text: string | null;
  address: string | null;
  linkLabel: string | null;
  linkUrl: string | null;
}

/**
 * The interactive part of "Where We Work": the globe, the card for the selected country, the country list and the
 * key. It starts on headquarters. The list is the same choice as the dots on the globe, so it also serves keyboard,
 * touch and screen-reader visitors.
 */
export function LocationsGlobe({
  places,
  legend,
  stat,
}: {
  places: Place[];
  legend: string | null;
  stat: { value: string; label: string | null; caption: string | null } | null;
}) {
  const [active, setActive] = useState(Math.max(0, places.findIndex((p) => p.hq)));
  const current = places[active] ?? places[0];

  return (
    <div className="wmap__frame reveal">
      <div className="wmap__info">
        {current && (
          <article key={current.name} className="wmap__card" aria-live="polite">
            <p className="wmap__eyebrow">{current.eyebrow ?? (current.hq ? "Headquarters" : "Active project country")}</p>
            <h3 className="wmap__place">{current.name}</h3>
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

        <ul className="wmap__list" aria-label="Countries">
          {places.map((p, i) => (
            <li key={p.name}>
              <button type="button" className={i === active ? "is-active" : undefined} aria-pressed={i === active} onClick={() => setActive(i)}>
                {p.name}
              </button>
            </li>
          ))}
        </ul>

        {(legend || stat) && (
          <div className="wmap__key">
            {stat && (
              <p className="wmap__stat">
                <span className="wmap__statv">{stat.value}</span>
                <span className="wmap__statl">
                  {stat.label}
                  {stat.caption && <b>{stat.caption}</b>}
                </span>
              </p>
            )}
            {legend && <p className="wmap__legend">{legend}</p>}
          </div>
        )}
      </div>

      <Globe points={places} active={active} onSelect={setActive} label="Interactive globe of the countries we work in" />
    </div>
  );
}
