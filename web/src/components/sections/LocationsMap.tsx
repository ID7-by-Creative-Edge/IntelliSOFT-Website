import { WordReveal } from "@/components/ui/WordReveal";
import { WORLD_MAP } from "@/content/world-map";
import type { LocationsSection } from "@/types/content";
import { MapMarkers, type Marker } from "./MapMarkers";

/**
 * "Where We Work": a world map drawn as plain SVG (see scripts/make-world-map.mjs), with a dot for each active project
 * country. The map itself is static and rendered on the server; only the dots and the card that follows them are
 * interactive (MapMarkers). The CMS needs just a country code per dot, so there are no coordinates to maintain.
 */
export function LocationsMap({ heading, legend, statValue, statLabel, statCaption, locations }: Omit<LocationsSection, "__component">) {
  const { width, height, regions, labels, points } = WORLD_MAP;

  const markers: Marker[] = locations.flatMap((l) => {
    const p = points[l.code.toUpperCase()];
    if (!p) return []; // an unknown code is skipped rather than breaking the page
    return [
      {
        name: l.name,
        hq: Boolean(l.headquarters),
        x: Math.round((p[0] / width) * 1000) / 10,
        y: Math.round((p[1] / height) * 1000) / 10,
        eyebrow: l.eyebrow ?? null,
        text: l.text ?? null,
        address: l.address ?? null,
        linkLabel: l.linkLabel ?? null,
        linkUrl: l.linkUrl ?? null,
      },
    ];
  });

  return (
    <section className="section section--wide section--soft wmap" aria-labelledby="wmap-h">
      <h2 id="wmap-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <MapMarkers
        markers={markers}
        legend={legend ?? null}
        stat={statValue ? { value: statValue, label: statLabel ?? null, caption: statCaption ?? null } : null}
        ratio={`${width} / ${height}`}
      >
        <svg
          className="wmap__svg"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`World map showing where we work: ${markers.map((m) => m.name).join(", ")}`}
        >
          {regions.map((r) => (
            <path key={r.id} className={`wmap__region wmap__region--${r.id}`} d={r.path} />
          ))}
          {labels.map((l) => (
            <text key={l.id} className="wmap__label" x={l.x} y={l.y} textAnchor="middle" aria-hidden="true">
              {l.text.toUpperCase()}
            </text>
          ))}
        </svg>
      </MapMarkers>
    </section>
  );
}
