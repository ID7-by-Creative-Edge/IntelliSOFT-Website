import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { CaseStudy } from "../types/content.ts";
import { matchesQuery, searchWords, wordsOf } from "./project-search.ts";

const study = {
  title: "OpenCHANJO immunisation registry",
  summary: "Digital vaccine records for Kenya.",
  filterPartner: "Ministry of Health",
  facts: [{ label: "Technologies", value: "FHIR, OpenMRS · Café" }],
} as CaseStudy;
const words = searchWords(study);

describe("wordsOf", () => {
  it("lower-cases, drops accents and punctuation", () => {
    assert.deepEqual(wordsOf("  Café-FHIR, (Kenya)! "), ["cafe", "fhir", "kenya"]);
  });
  it("returns nothing for blank text", () => {
    assert.deepEqual(wordsOf("   "), []);
  });
});

describe("searchWords", () => {
  it("collects words from the title, summary, partner and facts without repeats", () => {
    for (const word of ["openchanjo", "vaccine", "ministry", "fhir", "cafe"]) assert.ok(words.includes(word), word);
    assert.equal(new Set(words).size, words.length);
  });
  it("copes with a project that has only a title and summary", () => {
    assert.deepEqual(searchWords({ title: "A", summary: "B" } as CaseStudy), ["a", "b"]);
  });
});

describe("matchesQuery", () => {
  it("matches the start of a word, ignoring case and accents", () => {
    assert.ok(matchesQuery(words, "IMMUNI"));
    assert.ok(matchesQuery(words, "café"));
  });
  it("needs every typed word to match", () => {
    assert.ok(matchesQuery(words, "fhir kenya"));
    assert.ok(!matchesQuery(words, "fhir uganda"));
  });
  it("does not match the middle of a word", () => {
    assert.ok(!matchesQuery(words, "chanjo"));
  });
  it("matches everything for an empty or blank query", () => {
    assert.ok(matchesQuery(words, ""));
    assert.ok(matchesQuery(words, "   "));
  });
});
