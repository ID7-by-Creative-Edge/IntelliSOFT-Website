import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fallbackArticles } from "./articles.ts";
import { fallbackCaseStudies } from "./case-studies.ts";

const withPage = fallbackArticles.filter((a) => a.body?.length);
const paragraphs = (a: (typeof withPage)[number]) => (a.body ?? []).filter((b) => b.type === "text").map((b) => b.text ?? "");

describe("every article that has a page", () => {
  it("has a date label, a topic and a reading time, so all articles read alike", () => {
    for (const a of withPage) {
      assert.ok(a.dateLabel, `${a.slug} has no dateLabel`);
      assert.ok(a.topic, `${a.slug} has no topic`);
      assert.ok(a.readMinutes, `${a.slug} has no readMinutes`);
    }
  });

  it("keeps old-site leftovers out of the text", () => {
    const leftover = /All Rights Reserved|Facebook|\[qcld_|^[•\u2022]/;
    for (const a of withPage) {
      for (const p of paragraphs(a)) assert.ok(!leftover.test(p), `${a.slug}: "${p.slice(0, 40)}"`);
    }
  });

  it("does not open by repeating its own headline", () => {
    for (const a of withPage) assert.notEqual(paragraphs(a)[0]?.trim(), a.title, a.slug);
  });

  it("has unique slugs", () => {
    const slugs = fallbackArticles.map((a) => a.slug);
    assert.equal(new Set(slugs).size, slugs.length);
  });
});

describe("news that points at a case study", () => {
  it("names a case study that exists", () => {
    const slugs = new Set(fallbackCaseStudies.map((c) => c.slug));
    for (const a of fallbackArticles.filter((x) => x.caseStudySlug)) assert.ok(slugs.has(a.caseStudySlug!), `${a.slug} points at missing case study ${a.caseStudySlug}`);
  });
});
