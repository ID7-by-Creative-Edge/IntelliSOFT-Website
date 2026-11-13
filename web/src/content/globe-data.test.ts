import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const { land, places } = JSON.parse(readFileSync(new URL("./globe-data.json", import.meta.url), "utf8"));
const fallback = readFileSync(new URL("./fallback.ts", import.meta.url), "utf8");

describe("globe data", () => {
  it("has a position for every country code the homepage uses", () => {
    const codes = [...fallback.matchAll(/code: "([A-Z]{2})"/g)].map((m) => m[1]);
    assert.ok(codes.length > 0, "no country codes found");
    for (const code of codes) assert.ok(places[code], `no position for ${code}`);
  });

  it("keeps every position inside the valid latitude and longitude range", () => {
    for (const [code, [lat, lng]] of Object.entries<[number, number]>(places)) {
      assert.ok(Math.abs(lat) <= 90 && Math.abs(lng) <= 180, `${code} is out of range`);
    }
  });

  it("has a land outline of closed shapes the hexagon fill can handle", () => {
    assert.equal(land.type, "MultiPolygon");
    for (const [outer] of land.coordinates) {
      assert.deepEqual(outer[0], outer[outer.length - 1], "ring is not closed");
      assert.ok(new Set(outer.map((point: number[]) => point.join())).size >= 3, "ring collapsed to a point");
    }
  });
});
