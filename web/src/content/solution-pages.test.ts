import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fallbackCaseStudies } from "./case-studies.ts";
import { fallbackSolutionPages } from "./solution-pages.ts";

const page = (slug: string) => fallbackSolutionPages.find((p) => p.slug === slug);
const caseStudyUrls = new Set(fallbackCaseStudies.filter((c) => c.story?.length).map((c) => `/work/${c.slug}`));

describe("solution pages and their projects", () => {
  it("link each project card to a project page that exists, once per page", () => {
    for (const p of fallbackSolutionPages) {
      const urls = (p.projects ?? []).map((c) => c.url).filter(Boolean) as string[];
      for (const url of urls) assert.ok(caseStudyUrls.has(url), `${p.slug} links to missing ${url}`);
      assert.equal(new Set(urls).size, urls.length, `${p.slug} lists a project twice`);
    }
  });

  it("show the eHospital sites with a link each", () => {
    const urls = (page("ehospital")?.projects ?? []).map((c) => c.url);
    assert.equal(urls.length, 7);
    assert.ok(urls.every(Boolean), "an eHospital card has no link");
  });

  it("place the projects whose own text shows the work", () => {
    const has = (solution: string, work: string) => assert.ok(page(solution)?.projects?.some((c) => c.url === `/work/${work}`), `${solution} should list ${work}`);
    has("pharmacovigilance-systems", "pharmacovigilance-electronic-reporting-system");
    has("clinical-trial-registries", "ppb-ctr");
    has("sdg-monitoring", "sustainable-development-goals-monitoring-and");
    has("openhim-deployments", "mozambique-health-information-exchange");
    has("cht-integrations", "digital-health-ecosystem-project");
  });
});
