#!/usr/bin/env node
/**
 * Writes the two data files for the homepage globe:
 *  - web/src/content/globe-data.json: a latitude/longitude for every country code, so the CMS still needs only a code.
 *  - web/src/content/globe-land-dots.json: the centre of every land tile, as a flat list [lat, lng, lat, lng, ...].
 *    The globe draws one small hexagon at each. Working these out in the browser froze the page for about a second,
 *    so they are worked out here, once. The land outline is cut into one shape per country part (countries are not
 *    joined, because a joined Russia crosses the antimeridian and breaks the hexagon fill), coordinates rounded to 1 decimal.
 *
 *   cd scripts && npm install        (once)
 *   node make-globe-data.mjs
 *
 * The output is committed, so this only needs re-running to change the outline or the tile size.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { polygonToCells, cellToLatLng } from "h3-js";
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
const landShapes = rounded.filter(isShape);

const TILE_RESOLUTION = 3; // h3 resolution: about 0.9 degrees between tile centres
const toLatLng = (ring) => ring.map(([lon, lat]) => [lat, lon]);
const cells = new Set(landShapes.flatMap((polygon) => polygonToCells(polygon.map(toLatLng), TILE_RESOLUTION)));
const landDots = [...cells].flatMap((cell) => cellToLatLng(cell).map((degrees) => Math.round(degrees * 100) / 100));

const places = Object.fromEntries(countries.filter((c) => c.latlng?.length === 2).map((c) => [c.cca2, c.latlng]));

const content = resolve(here, "../web/src/content");
writeFileSync(resolve(content, "globe-data.json"), JSON.stringify({ places }));
writeFileSync(resolve(content, "globe-land-dots.json"), JSON.stringify(landDots));
console.log(`wrote globe-data.json (${Object.keys(places).length} countries) and globe-land-dots.json (${landDots.length / 2} land tiles) in ${content}`);
