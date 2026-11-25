"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Globe, type GlobePoint } from "@/components/ui/Globe";

export interface Place extends GlobePoint {
  region: string | null;
  eyebrow: string | null;
  text: string | null;
  address: string | null;
  linkLabel: string | null;
  linkUrl: string | null;
}

interface RegionGroup {
  region: string;
  places: { place: Place; index: number }[];
}

/** Countries other than headquarters, in region groups ordered by each region's first appearance. A country with no region stands alone. */
function groupByRegion(places: Place[]): RegionGroup[] {
  const groups: RegionGroup[] = [];
  places.forEach((place, index) => {
    if (place.hq) return;
    const region = place.region ?? place.name;
    let group = groups.find((g) => g.region === region);
    if (!group) {
      group = { region, places: [] };
      groups.push(group);
    }
    group.places.push({ place, index });
  });
  return groups;
}

/**
 * The interactive part of "Where We Work": the globe, the card for the selected country, the country list and the
 * key. It starts on headquarters, with every region collapsed. The list is the same choice as the dots on the globe,
 * so it also serves keyboard, touch and screen-reader visitors. With close to thirty countries, a flat list reads as
 * a wall of text, so the list is grouped by region, one region open at a time; the globe's own dots for that
 * region's countries pick up the accent colour too, so the list and the globe read as the one selection.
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
  const uid = useId();
  const [active, setActive] = useState(Math.max(0, places.findIndex((p) => p.hq)));
  const current = places[active] ?? places[0];
  const hqIndex = places.findIndex((p) => p.hq);
  const groups = groupByRegion(places);
  const [openRegion, setOpenRegion] = useState<string | null>(null);
  // kept to the region's own name, not `groups` (a fresh array every render): picking another country in the same
  // region must not hand the globe a new Set for nothing.
  const highlighted = useMemo(
    () => new Set(groupByRegion(places).find((g) => g.region === openRegion)?.places.map(({ place }) => place.name)),
    [places, openRegion],
  );

  // picking a country (from the list, the globe's own dots, or a reload that starts on one) opens its region
  useEffect(() => {
    const region = places[active]?.region;
    if (region) setOpenRegion(region);
  }, [active, places]);

  return (
    <div className="wmap__frame reveal">
      <div className="wmap__info">
        {current && (
          <article key={current.name} className="wmap__card" aria-live="polite">
            <p className="wmap__eyebrow">{current.eyebrow ?? (current.hq ? "Headquarters" : "Active project country")}</p>
            <h3 className="wmap__place">{current.name}</h3>
            {current.text && <p className="wmap__text">{current.text}</p>}
            {current.address && <p className="wmap__addr">{current.address}</p>}
            {current.hq && current.linkLabel && current.linkUrl && (
              <Link href={current.linkUrl} className="wmap__go" data-track="map" data-track-id={current.name} data-track-location="home_map">
                {current.linkLabel}
                <ArrowRight size={13} />
              </Link>
            )}
            {!current.hq && (
              <Link href={`/work?country=${encodeURIComponent(current.name)}`} className="wmap__go" data-track="map" data-track-id={current.name} data-track-location="home_map_work">
                View our work in {current.name}
                <ArrowRight size={13} />
              </Link>
            )}
          </article>
        )}

        <div className="wmap__groups" aria-label="Countries">
          {hqIndex >= 0 && (
            <button
              type="button"
              className={`wmap__hq${hqIndex === active ? " is-active" : ""}`}
              aria-pressed={hqIndex === active}
              onClick={() => setActive(hqIndex)}
            >
              {places[hqIndex]!.name}
            </button>
          )}
          {groups.map((group, i) => {
            const hasRegion = Boolean(group.places[0]!.place.region);
            const isOpen = !hasRegion || group.region === openRegion;
            const listId = `${uid}-region-${i}`;
            const list = (
              <ul className="wmap__list" id={listId}>
                {group.places.map(({ place, index }) => (
                  <li key={place.name}>
                    <button type="button" className={index === active ? "is-active" : undefined} aria-pressed={index === active} onClick={() => setActive(index)}>
                      {place.name}
                    </button>
                  </li>
                ))}
              </ul>
            );
            if (!hasRegion) return <div className="wmap__group" key={group.region}>{list}</div>;
            return (
              <div className="wmap__group" key={group.region}>
                <button
                  type="button"
                  className={`wmap__regionbtn${isOpen ? " is-open" : ""}`}
                  aria-expanded={isOpen}
                  aria-controls={listId}
                  onClick={() => setOpenRegion((cur) => (cur === group.region ? null : group.region))}
                >
                  {group.region}
                  <svg className="wmap__chev" width="10" height="7" viewBox="0 0 10 7" fill="none" aria-hidden="true">
                    <path d="m1 1.2 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className={`wmap__collapse${isOpen ? " is-open" : ""}`}>{list}</div>
              </div>
            );
          })}
        </div>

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

      <Globe
        points={places}
        active={active}
        onSelect={setActive}
        label="Interactive globe of the countries we work in"
        highlighted={highlighted}
      />
    </div>
  );
}
