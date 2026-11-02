import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ALL, articleMeta, filterArticles, headingId, initials, pickFeatured, related, tocItems } from "./articles.ts";
import type { Article } from "../types/content";

const make = (slug: string, over: Partial<Article> = {}): Article => ({ slug, title: slug, category: "Article", date: "2026-01-01", ...over });
const base = { category: "All", query: "", topic: ALL, country: ALL, sort: "newest" } as const;

describe("filterArticles", () => {
  const list = [
    make("a", { category: "News", date: "2025-01-01", topic: "AI", country: "Kenya", excerpt: "Mpox response" }),
    make("b", { date: "2026-05-01", topic: "Design", author: "Mercy" }),
    make("c", { category: "Event", date: "2024-01-01", country: "Tanzania" }),
  ];
  it("sorts newest and oldest first", () => {
    assert.deepEqual(filterArticles(list, base).map((a) => a.slug), ["b", "a", "c"]);
    assert.deepEqual(filterArticles(list, { ...base, sort: "oldest" }).map((a) => a.slug), ["c", "a", "b"]);
  });
  it("filters by category, topic and country", () => {
    assert.deepEqual(filterArticles(list, { ...base, category: "Event" }).map((a) => a.slug), ["c"]);
    assert.deepEqual(filterArticles(list, { ...base, topic: "AI" }).map((a) => a.slug), ["a"]);
    assert.deepEqual(filterArticles(list, { ...base, country: "Tanzania" }).map((a) => a.slug), ["c"]);
  });
  it("searches title, summary, topic and author, ignoring case and spaces", () => {
    assert.deepEqual(filterArticles(list, { ...base, query: "  MPOX " }).map((a) => a.slug), ["a"]);
    assert.deepEqual(filterArticles(list, { ...base, query: "mercy" }).map((a) => a.slug), ["b"]);
  });
  it("returns nothing for no match or an empty list, and does not change its input", () => {
    assert.deepEqual(filterArticles(list, { ...base, query: "zzz" }), []);
    assert.deepEqual(filterArticles([], base), []);
    assert.equal(list[0]!.slug, "a");
  });
});

describe("pickFeatured", () => {
  it("uses ranked items first, in rank order", () => {
    const { lead, latest } = pickFeatured([make("x"), make("r2", { featuredRank: 2 }), make("r1", { featuredRank: 1 })]);
    assert.equal(lead?.slug, "r1");
    assert.deepEqual(latest.map((a) => a.slug), ["r2"]);
  });
  it("falls back to the newest items when nothing is ranked", () => {
    const { lead } = pickFeatured([make("old", { date: "2020-01-01" }), make("new", { date: "2026-01-01" })]);
    assert.equal(lead?.slug, "new");
  });
  it("caps the latest list and handles no articles", () => {
    const many = Array.from({ length: 9 }, (_, i) => make(`n${i}`, { featuredRank: i + 1 }));
    assert.equal(pickFeatured(many).latest.length, 4);
    assert.deepEqual(pickFeatured([]), { lead: null, latest: [] });
  });
});

describe("related", () => {
  const cur = make("cur", { topic: "AI", category: "Article" });
  it("excludes the current article and prefers the same topic", () => {
    const out = related([cur, make("other", { category: "News" }), make("same", { topic: "AI", category: "News" })], cur);
    assert.deepEqual(out.map((a) => a.slug), ["same", "other"]);
  });
  it("respects the count", () => {
    assert.equal(related([cur, make("1"), make("2"), make("3"), make("4")], cur, 2).length, 2);
  });
});

describe("headings and contents list", () => {
  it("drops the numbering and makes a url-safe id", () => {
    assert.equal(headingId("1. Assess readiness before you build"), "assess-readiness-before-you-build");
    assert.equal(headingId("  What's next?  "), "what-s-next");
  });
  it("lists only headings", () => {
    const items = tocItems([{ type: "text", text: "x" }, { type: "heading", text: "2. Design offline" }, { type: "subheading", text: "y" }]);
    assert.deepEqual(items, [{ id: "design-offline", label: "Design offline" }]);
    assert.deepEqual(tocItems(), []);
  });
});

describe("articleMeta and initials", () => {
  it("joins what exists", () => {
    assert.equal(articleMeta(make("a", { dateLabel: "July 2026", readMinutes: 3 })), "July 2026 · 3 min read");
    assert.equal(articleMeta(make("a")), "");
  });
  it("makes initials", () => {
    assert.equal(initials("Mercy Wanjama"), "MW");
    assert.equal(initials("  ada "), "A");
    assert.equal(initials(""), "");
  });
});
