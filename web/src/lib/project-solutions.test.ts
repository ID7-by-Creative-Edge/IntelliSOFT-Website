import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fallbackSolutionPages } from "../content/solution-pages.ts";
import { solutionsForProject } from "./project-solutions.ts";

describe("solutionsForProject", () => {
  it("lists every solution page that carries the project, with its own link", () => {
    const urls = solutionsForProject("liberia-electronic-medical-record-system", fallbackSolutionPages).map((s) => s.url);
    for (const slug of ["offline-first-mobile-tools", "pharmacy-management", "billing", "offline-emr", "dhis2-reporting"]) {
      assert.ok(urls.includes(`/solutions/${slug}`), slug);
    }
  });

  it("finds the eHospital page for a hospital project", () => {
    assert.ok(solutionsForProject("south-sudan-emr", fallbackSolutionPages).some((s) => s.url === "/solutions/ehospital"));
  });

  it("returns nothing for a project no solution page lists, or an unknown slug", () => {
    assert.deepEqual(solutionsForProject("no-such-project", fallbackSolutionPages), []);
    assert.deepEqual(solutionsForProject("afyaai", []), []);
  });

  it("does not match a slug that only starts the same", () => {
    assert.deepEqual(solutionsForProject("africa-on", fallbackSolutionPages), []);
  });
});
