import { WordReveal } from "@/components/ui/WordReveal";
import globeData from "@/content/globe-data.json";
import type { LocationsSection } from "@/types/content";
import { LocationsGlobe, type Place } from "./LocationsGlobe";

const PLACES = globeData.places as unknown as Record<string, [number, number]>;

/**
 * "Where We Work": a 3D globe with a point for each active project country (see Globe). The CMS needs just a country
 * code per point; latitude and longitude come from scripts/make-globe-data.mjs.
 */
export function LocationsMap({ heading, legend, statValue, statLabel, statCaption, locations }: Omit<LocationsSection, "__component">) {
  const places: Place[] = locations.flatMap((l) => {
    const at = PLACES[l.code.toUpperCase()];
    if (!at) return []; // an unknown code is skipped rather than breaking the page
    return [
      {
        name: l.name,
        hq: Boolean(l.headquarters),
        lat: at[0],
        lng: at[1],
        region: l.region ?? null,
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
      <LocationsGlobe
        places={places}
        legend={legend ?? null}
        stat={statValue ? { value: statValue, label: statLabel ?? null, caption: statCaption ?? null } : null}
      />
    </section>
  );
}
