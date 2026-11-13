#!/usr/bin/env node
/**
 * Writes web/src/content/globe-data.json for the homepage globe: the land outline (every country's shapes in one list,
 * coordinates rounded to 1 decimal; countries are not joined, because a joined Russia crosses the antimeridian and breaks the
 * globe's hexagon fill) and a latitude/longitude for every country code, so the CMS still needs only a code.
 *
 *   cd scripts && npm install        (once)
 *   node make-globe-data.mjs
 *
 * The output is committed, so this only needs re-running to change the outline.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { feature } from "topojson-client";

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const topology = JSON.parse(readFileSync(require.resolve("world-atlas/countries-110m.json"), "utf8"));
const countries = JSON.parse(readFileSync(require.resolve("world-countries/countries.json"), "utf8"));

const round = (n) => Math.round(n * 10) / 10;
const shapes = feature(topology, topology.objects.countries).features
  .filter((f) => f.id !== "010") // 010 is Antarctica
  .flatMap((f) => (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates));
const rounded = shapes.map((polygon) => polygon.map((ring) => ring.map(([lon, lat]) => [round(lon), round(lat)])));
const isShape = (polygon) => new Set(polygon[0].map((point) => point.join())).size >= 3; // rounding can shrink a tiny islet to a point
const land = { type: "MultiPolygon", coordinates: rounded.filter(isShape) };

const places = Object.fromEntries(countries.filter((c) => c.latlng?.length === 2).map((c) => [c.cca2, c.latlng]));

const out = resolve(here, "../web/src/content/globe-data.json");
writeFileSync(out, JSON.stringify({ land, places }));
console.log(`wrote ${out}: ${land.coordinates.length} land shapes, ${Object.keys(places).length} countries`);
