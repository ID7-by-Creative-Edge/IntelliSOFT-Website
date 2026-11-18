import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fallbackCaseStudies } from "./case-studies.ts";

const SOLUTIONS = ["Community health", "Facility systems", "Health information exchange", "National health systems", "Disease surveillance", "Policy & advisory"];

describe("every case study", () => {
  it("has its own slug and its own place in the list", () => {
    const slugs = fallbackCaseStudies.map((c) => c.slug);
    assert.equal(new Set(slugs).size, slugs.length, "duplicate slug");
    const orders = fallbackCaseStudies.map((c) => c.order);
    assert.equal(new Set(orders).size, orders.length, "duplicate order");
  });

  it("can be found with the /work filters", () => {
    for (const c of fallbackCaseStudies) {
      assert.ok(c.filterCountry && c.filterArea, `${c.slug} is missing a country or area filter`);
      assert.ok(SOLUTIONS.includes(c.filterSolution ?? ""), `${c.slug}: unknown solution "${c.filterSolution}"`);
    }
  });

  it("has card text and a link label", () => {
    for (const c of fallbackCaseStudies) {
      assert.ok(c.cardText?.trim() && c.ctaLabel, c.slug);
    }
  });

  it("includes the projects from the Project Profiles document that were once missing, each with a story", () => {
    const missing = [
      "digital-facility-inspection-tool",
      "electronic-kenya-quality-model-for-health-ekqmh",
      "nextgen-ehospital",
      "ugandaemr",
      "i-tech-haiti-isanteplus",
      "bethany-kids-kijabe-hospital",
      "bahmni-snomed",
      "bahmni-support-for-indicator-level-reporting",
      "kenya-digital-health-policy-and-legal-frameworks",
      "covid-19-digital-square-openhie-data-exchange",
    ];
    for (const slug of missing) {
      const study = fallbackCaseStudies.find((c) => c.slug === slug);
      assert.ok(study?.story?.length, `${slug} is missing or has no story`);
    }
  });

  it("uses the client's names", () => {
    const titles = fallbackCaseStudies.map((c) => c.title).join("|");
    assert.ok(titles.includes("Next Generation Supervisor App (NGSA)"));
    assert.ok(!/Living Goods NGSA/.test(titles));
  });
});
