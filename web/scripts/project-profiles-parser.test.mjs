import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fieldText, parseProjectProfiles } from "./project-profiles-parser.mjs";

const doc = (...lines) => lines.join("\n");

describe("parseProjectProfiles", () => {
  it("returns nothing for an empty document", () => {
    assert.deepEqual(parseProjectProfiles(""), []);
  });

  it("ignores numbered lines that come before the first group header", () => {
    assert.deepEqual(parseProjectProfiles(doc("1. Not a project", "Summary: x")), []);
  });

  it("reads a group, its numbered projects and their labelled fields", () => {
    const [first, second] = parseProjectProfiles(
      doc("Category: Health Information Systems", "1. First", "Summary: One.", "Countries: Kenya", "2. Second", "Summary: Two."),
    );
    assert.equal(first.group, "Health Information Systems");
    assert.equal(first.title, "First");
    assert.equal(fieldText(first, "summary"), "One.");
    assert.equal(fieldText(first, "countries"), "Kenya");
    assert.equal(second.title, "Second");
  });

  it("splits labels the doc runs on from the previous field", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Summary: Short. Impact: Big. Countries: Kenya"));
    assert.equal(fieldText(entry, "summary"), "Short.");
    assert.equal(fieldText(entry, "impact"), "Big.");
    assert.equal(fieldText(entry, "countries"), "Kenya");
  });

  it("keeps 'Expected Impact' apart from 'Impact'", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Expected Impact: Later.", "Impact: Now."));
    assert.equal(fieldText(entry, "expectedImpact"), "Later.");
    assert.equal(fieldText(entry, "impact"), "Now.");
  });

  it("merges a label the doc repeats into one field", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Impact: One.", "Countries: Kenya", "Impact: Two."));
    assert.equal(entry.fields.filter((f) => f.key === "impact").length, 1);
    assert.equal(fieldText(entry, "impact"), "One. Two.");
  });

  it("treats text before any label as the summary", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Plain opening text.", "Countries: Kenya"));
    assert.equal(fieldText(entry, "summary"), "Plain opening text.");
  });

  it("maps the doc's different goal labels to one key", () => {
    const entries = parseProjectProfiles(doc("Category: G", "1. A", "Goals: x", "2. B", "Project Goals: y", "3. C", "Objectives: z"));
    assert.deepEqual(entries.map((e) => fieldText(e, "goals")), ["x", "y", "z"]);
  });

  it("keeps an unknown label under its own key instead of dropping it", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Lessons Learned: Plenty."));
    assert.equal(fieldText(entry, "other:lessons learned"), "Plenty.");
  });

  it("tracks sub-categories and clears them at the next group", () => {
    const entries = parseProjectProfiles(
      doc("Category: Disease", "Sub-category: Malaria", "1. A", "Sub-category: Cancer", "2. B", "Category: Data", "1. C"),
    );
    assert.deepEqual(entries.map((e) => [e.group, e.subgroup]), [["Disease", "Malaria"], ["Disease", "Cancer"], ["Data", null]]);
  });

  it("does not take a project's own 'Category:' line for a group header", () => {
    const [entry] = parseProjectProfiles(doc("Category: Group", "1. P", "Category: Own", "Summary: x"));
    assert.equal(entry.group, "Group");
    assert.equal(fieldText(entry, "category"), "Own");
  });

  it("stops at the events section and handles Windows line endings", () => {
    const entries = parseProjectProfiles(doc("Category: G\r", "1. P\r", "Summary: x\r", "Global Digital Health Forums", "2. Not a project"));
    assert.deepEqual(entries.map((e) => e.title), ["P"]);
  });

  it("drops an attached video's file name instead of adding it to the previous field", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Services Delivered: Built it.", "Portal Video.mov -RELATED VIDEO"));
    assert.equal(fieldText(entry, "services"), "Built it.");
  });

  it("accepts curly apostrophes in labels", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "IntelliSOFT’s Responsibilities: Built it."));
    assert.equal(fieldText(entry, "role"), "Built it.");
  });
});

describe("fieldText", () => {
  it("is null for a missing or empty field", () => {
    const [entry] = parseProjectProfiles(doc("Category: G", "1. P", "Countries:"));
    assert.equal(fieldText(entry, "missing"), null);
    assert.equal(fieldText(entry, "countries"), null);
  });
});
