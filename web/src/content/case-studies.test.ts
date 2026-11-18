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

  it("sits in one of the Project Profiles doc's eight categories, with a sub-category only under Disease and Program-Specific", () => {
    const PROGRAM = "Disease and Program-Specific Digital Solutions";
    const categories = [
      "Health System Strengthening",
      "Guidelines, Policies and Toolkits",
      "Data, AI and Advanced Analytics",
      "Digital Public Infrastructure (DPI) for Health",
      "Disease Surveillance, Health Safety and Compliance",
      "Capacity Building and Training",
      PROGRAM,
      "Community Health and Frontline Workforce Solutions",
    ];
    const subCategories = ["RMNCH", "NCDs", "Cancer", "Malaria", "Immunization"];
    for (const c of fallbackCaseStudies) {
      const [category, sub] = (c.filterArea ?? "").split(" — ");
      assert.ok(categories.includes(category), `${c.slug}: unknown category "${c.filterArea}"`);
      if (sub) assert.ok(category === PROGRAM && subCategories.includes(sub), `${c.slug}: unexpected sub-category "${sub}"`);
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

  it("marks exactly the three written case studies for the /work 'Case studies' filter", () => {
    const flagged = fallbackCaseStudies.filter((c) => c.isCaseStudy).map((c) => c.slug).sort();
    assert.deepEqual(flagged, ["cure-international-hospital-ehospital", "south-sudan-emr", "st-joseph-ehospital-implementation-and-ict"]);
  });

  it("gives each written case study a real photo or screenshot, a full story and no placeholder text", () => {
    for (const c of fallbackCaseStudies.filter((s) => s.isCaseStudy)) {
      assert.ok(c.cover?.url.endsWith(".webp"), `${c.slug} needs a WebP cover`);
      assert.ok(!c.photoNote, `${c.slug} still asks for a photo`);
      assert.ok((c.story?.length ?? 0) >= 5, `${c.slug} has a short story`);
      assert.ok(!JSON.stringify(c.story).includes("on its way"), `${c.slug} still has placeholder text`);
      assert.ok(!c.cardText?.endsWith("St."), `${c.slug} has a cut-off card text`);
    }
  });

  it("gives the Cure Kenya case study a full story and its three photos", () => {
    const cure = fallbackCaseStudies.find((c) => c.slug === "cure-international-hospital-ehospital");
    assert.ok(cure?.story?.length, "Cure story missing");
    assert.equal(cure.gallery?.length, 3);
    assert.ok(cure.gallery?.every((g) => g.url.endsWith(".webp")), "Cure photos must be WebP");
  });

  it("uses the client's names", () => {
    const titles = fallbackCaseStudies.map((c) => c.title).join("|");
    assert.ok(titles.includes("Next Generation Supervisor App (NGSA)"));
    assert.ok(!/Living Goods NGSA/.test(titles));
  });
});
