import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { recognitionProjects, recognitions, recognitionsForProject } from "./recognitions.ts";
import { fallbackAboutPage } from "./about.ts";

const linkUrls = (text: string) => [...text.matchAll(/\]\((.*?)\)/g)].map((m) => m[1]);

describe("recognitions", () => {
  it("lists the client's six recognitions, each with a label and text", () => {
    assert.equal(recognitions.length, 6);
    assert.equal(new Set(recognitions.map((r) => r.name)).size, 6, "duplicate label");
    for (const r of recognitions) assert.ok(r.text?.trim().length, `${r.name} has no text`);
  });

  it("keeps the client's wording, including its spelling and quote", () => {
    const all = recognitions.map((r) => r.text).join("\n");
    assert.ok(all.includes("IntelliSOFT is recognized as a Gold-Level Endorser"));
    assert.ok(all.includes("I’m extending sincere congratulations on IntelliSOFT’s result as a Gold-Level Endorser!"));
    assert.ok(all.includes("~ Claudine Lim | Manager, Principles for Digital Development, Digital Impact Alliance at the United Nations Foundation ~"));
    assert.ok(all.includes("nearly 50 [Grand Challenges](https://gcgh.grandchallenges.org/about) grant winners"));
    assert.ok(!all.includes("Read More") && !all.includes("Read more") && !all.includes("Read the press release"));
  });

  it("links only to https pages that are public", () => {
    const urls = recognitions.flatMap((r) => linkUrls(r.text ?? ""));
    assert.ok(urls.length > 0);
    for (const url of urls) {
      assert.ok(url.startsWith("https://") || url === "http://digitalpublicgoods.net/registry/", url);
      assert.ok(!/docs\.google\.com|drive\.google\.com|intellisoftkenya\.com/.test(url), `${url} is not public or does not answer`);
    }
  });

  it("is the one list the About page uses", () => {
    assert.equal(fallbackAboutPage.awards, recognitions);
  });
});

describe("recognitions on project pages", () => {
  it("name only recognitions that exist, and only projects that have a page with a story", async () => {
    const { fallbackCaseStudies } = await import("./case-studies.ts");
    const names = recognitions.map((r) => r.name);
    for (const [slug, wanted] of Object.entries(recognitionProjects)) {
      assert.ok(fallbackCaseStudies.find((c) => c.slug === slug)?.story?.length, `${slug} has no project page`);
      for (const name of wanted) assert.ok(names.includes(name), `${slug}: unknown recognition "${name}"`);
    }
  });

  it("picks a project's recognitions from the list it is given", () => {
    assert.deepEqual(recognitionsForProject("afyaai", recognitions).map((r) => r.name), ["Grand Challenges grant winner"]);
    assert.equal(recognitionsForProject("ohs-player", recognitions).length, 1);
    assert.equal(recognitionsForProject("south-sudan-emr", recognitions).length, 0);
    assert.equal(recognitionsForProject("afyaai", []).length, 0);
  });
});
