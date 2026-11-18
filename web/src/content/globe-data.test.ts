import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fallbackCaseStudies } from "./case-studies.ts";
import { reserveGlobeCountries } from "./globe-reserve.ts";

const { places } = JSON.parse(readFileSync(new URL("./globe-data.json", import.meta.url), "utf8"));
const landDots: number[] = JSON.parse(readFileSync(new URL("./globe-land-dots.json", import.meta.url), "utf8"));
const fallback = readFileSync(new URL("./fallback.ts", import.meta.url), "utf8");

describe("globe data", () => {
  it("has a position for every country code the homepage uses", () => {
    const codes = [...fallback.matchAll(/code: "([A-Z]{2})"/g)].map((m) => m[1]);
    assert.ok(codes.length > 0, "no country codes found");
    for (const code of codes) assert.ok(places[code], `no position for ${code}`);
  });

  it("lists each country once", () => {
    const codes = [...fallback.matchAll(/code: "([A-Z]{2})"/g)].map((m) => m[1]);
    assert.equal(new Set(codes).size, codes.length, "a country is listed twice");
  });

  it("shows every country that has a project page on /work, and only countries a project names", () => {
    const names = [...fallback.matchAll(/name: "([^"]+)",\s*code: "[A-Z]{2}"/g)].map((m) => m[1].replace("Nairobi, ", "")); // headquarters is "Nairobi, Kenya"
    const projectText = JSON.stringify(fallbackCaseStudies);
    const withPages = new Set(fallbackCaseStudies.map((c) => c.filterCountry).filter((c) => c && c !== "Multi-country"));
    for (const country of withPages) assert.ok(names.includes(country as string), `${country} has a project page but is not on the globe`);
    for (const name of names) assert.ok(projectText.includes(name), `${name} is on the globe but no project names it`);
  });

  it("keeps the rest of the Project Profiles doc's country table in reserve, so nothing in the doc is lost", () => {
    const shown = [...fallback.matchAll(/code: "([A-Z]{2})"/g)].map((m) => m[1]);
    const reserve = reserveGlobeCountries.map((c) => c.code);
    const docTable = ["KE", "UG", "SS", "ET", "SO", "DJ", "SD", "RW", "TZ", "ER", "BW", "ZW", "MZ", "MG", "KM", "MU", "SC", "LR", "LY", "CI", "NG", "SL", "NE", "BJ", "CO", "HT"];
    assert.deepEqual([...shown, ...reserve].sort(), [...docTable].sort());
    for (const code of reserve) assert.ok(places[code], `no position for reserve country ${code}`);
  });

  it("keeps every position inside the valid latitude and longitude range", () => {
    for (const [code, [lat, lng]] of Object.entries<[number, number]>(places)) {
      assert.ok(Math.abs(lat) <= 90 && Math.abs(lng) <= 180, `${code} is out of range`);
    }
  });

  it("has land tiles as a flat list of latitude and longitude pairs, all on the globe", () => {
    assert.equal(landDots.length % 2, 0, "a latitude has no longitude");
    for (let i = 0; i < landDots.length; i += 2) {
      assert.ok(Math.abs(landDots[i]!) <= 90 && Math.abs(landDots[i + 1]!) <= 180, `tile ${i / 2} is out of range`);
    }
  });

  it("has enough tiles to draw the continents, and puts them on land", () => {
    const tiles = landDots.length / 2;
    assert.ok(tiles > 5000 && tiles < 30000, `${tiles} tiles is not a plausible amount of land`);
    const near = (lat: number, lng: number, within = 1) => landDots.some((v, i) => i % 2 === 0 && Math.abs(v - lat) < within && Math.abs(landDots[i + 1]! - lng) < within);
    assert.ok(near(-1.3, 36.8), "no land at Nairobi");
    assert.ok(!near(0, -150, 5), "land in the middle of the Pacific");
  });
});
