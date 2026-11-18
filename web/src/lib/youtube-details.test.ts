import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readWatchPage, tidyDescription } from "./youtube-details.ts";

const BS = String.fromCharCode(92); // a backslash, as it appears inside the page's JSON

describe("readWatchPage", () => {
  it("prefers the full description over the shortened meta tag", () => {
    const html = '<meta property="og:title" content="Mama&#39;s Hub &amp; more"><meta property="og:description" content="Short...">' + '"shortDescription":"Line one' + BS + 'nLine ' + BS + '"two' + BS + '""';
    assert.deepEqual(readWatchPage(html), { title: "Mama's Hub & more", description: 'Line one\nLine "two"' });
  });

  it("falls back to the meta description, then to nothing", () => {
    assert.equal(readWatchPage('<meta property="og:description" content="Only meta">').description, "Only meta");
    assert.deepEqual(readWatchPage(""), { title: null, description: null });
  });

  it("survives a broken description string", () => {
    assert.equal(readWatchPage('"shortDescription":"bad ' + BS + 'u12"').description, null);
  });
});

describe("tidyDescription", () => {
  it("keeps a short text and squeezes blank runs", () => {
    assert.equal(tidyDescription("a\n\n\n\nb"), "a\n\nb");
  });

  it("cuts a long text at a word", () => {
    const cut = tidyDescription("word ".repeat(300), 50);
    assert.ok(cut.endsWith("…") && cut.length <= 51 && !cut.endsWith(" …"));
  });
});
