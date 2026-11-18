import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { areaOptions, inArea } from "./project-areas.ts";

const PROGRAM = "Disease and Program-Specific Digital Solutions";

describe("areaOptions", () => {
  it("lists each category once, alphabetically, with sub-categories indented beneath their category", () => {
    const options = areaOptions([`${PROGRAM} — Malaria`, "Health System Strengthening", `${PROGRAM} — Cancer`, "Health System Strengthening", "Capacity Building and Training"]);
    assert.deepEqual(
      options.map((o) => o.value),
      ["Capacity Building and Training", PROGRAM, `${PROGRAM} — Cancer`, `${PROGRAM} — Malaria`, "Health System Strengthening"],
    );
    assert.equal(options[2].label.trim(), "Cancer");
    assert.ok(options[2].label.startsWith(" "), "a sub-category is indented");
    assert.equal(options[1].label, PROGRAM);
  });

  it("offers a category even when only its sub-categories have projects", () => {
    assert.equal(areaOptions([`${PROGRAM} — Cancer`])[0].value, PROGRAM);
  });

  it("ignores empty values and handles an empty list", () => {
    assert.deepEqual(areaOptions([]), []);
    assert.deepEqual(areaOptions([null, undefined, ""]), []);
  });
});

describe("inArea", () => {
  it("keeps everything when nothing is chosen", () => {
    assert.ok(inArea("Health System Strengthening", ""));
    assert.ok(inArea(null, ""));
  });

  it("keeps a category's sub-categories when the category is chosen", () => {
    assert.ok(inArea(`${PROGRAM} — Cancer`, PROGRAM));
    assert.ok(inArea(`${PROGRAM} — Malaria`, PROGRAM));
  });

  it("keeps only one sub-category when it is chosen", () => {
    assert.ok(inArea(`${PROGRAM} — Cancer`, `${PROGRAM} — Cancer`));
    assert.ok(!inArea(`${PROGRAM} — Malaria`, `${PROGRAM} — Cancer`));
  });

  it("does not match a category that only starts with the same words", () => {
    assert.ok(!inArea("Disease Surveillance, Health Safety and Compliance", "Disease"));
    assert.ok(!inArea("Health System Strengthening", PROGRAM));
    assert.ok(!inArea(null, PROGRAM));
  });
});
