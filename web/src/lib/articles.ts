import type { Article, ArticleBlock, ArticleCategory } from "@/types/content";

/** The filter chips on /insights; "News" also covers items tagged "Recognition". */
export type CategoryFilter = "All" | ArticleCategory;
export type SortOrder = "newest" | "oldest";

export interface InsightFilters {
  category: CategoryFilter;
  query: string;
  topic: string;
  country: string;
  sort: SortOrder;
}

export const ALL = "All";

/** Only articles with a body get a page of their own. */
export const hasPage = (a: Article) => !!a.body?.length;

export const articleHref = (a: Article) => (hasPage(a) ? `/insights/${a.slug}` : null);

/** The little tag on a card: the item's own label ("Recognition") or its category. */
export const tagText = (a: Article) => a.tagLabel || a.category;

/** "November 2022 · Mercy Wanjama · 4 min read · Event recap", with whatever is missing left out. */
export function articleMeta(a: Article) {
  return [a.dateLabel, a.author, a.readMinutes ? `${a.readMinutes} min read` : null, a.meta].filter(Boolean).join(" · ");
}

/** "1. Assess readiness" becomes "Assess readiness": the numbering is for the body, not the contents list. */
export const tocLabel = (heading: string) => heading.replace(/^\d+\.\s*/, "");

/** An id for a heading, used by the "On this page" links. */
export const headingId = (heading: string) =>
  tocLabel(heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** The headings that appear in "On this page". */
export function tocItems(body: ArticleBlock[] | null = []) {
  return (body ?? [])
    .filter((b): b is ArticleBlock & { text: string } => b.type === "heading" && !!b.text)
    .map((b) => ({ id: headingId(b.text), label: tocLabel(b.text) }));
}

const byDate = (a: Article, b: Article) => b.date.localeCompare(a.date);

/**
 * The featured block at the top of /insights: the large story and the "Latest" list. Items ranked in the CMS come
 * first, in rank order; if nothing is ranked the newest items fill it.
 */
export function pickFeatured(articles: Article[], latestCount = 4) {
  const ranked = articles.filter((a) => a.featuredRank).sort((a, b) => a.featuredRank! - b.featuredRank!);
  const ordered = ranked.length ? ranked : [...articles].sort(byDate);
  const [lead, ...rest] = ordered;
  return { lead: lead ?? null, latest: rest.slice(0, latestCount) };
}

/** Distinct, sorted values of a field, for the Topic and Country menus. */
export function distinct(articles: Article[], field: "topic" | "country") {
  return [...new Set(articles.map((a) => a[field]).filter((v): v is string => !!v))].sort((a, b) => a.localeCompare(b));
}

/** Applies the chips, search box, menus and sort on /insights. Search looks at the title, summary, topic and author. */
export function filterArticles(articles: Article[], f: InsightFilters) {
  const q = f.query.trim().toLowerCase();
  const list = articles.filter((a) => {
    if (f.category !== ALL && a.category !== f.category) return false;
    if (f.topic !== ALL && a.topic !== f.topic) return false;
    if (f.country !== ALL && a.country !== f.country) return false;
    if (!q) return true;
    return [a.title, a.excerpt, a.topic, a.author].some((v) => v?.toLowerCase().includes(q));
  });
  return list.sort((a, b) => (f.sort === "newest" ? byDate(a, b) : -byDate(a, b)));
}

/** Up to `count` other articles to read next: the same topic first, then the same category, newest first. */
export function related(articles: Article[], current: Article, count = 3) {
  const score = (a: Article) => (a.topic && a.topic === current.topic ? 2 : 0) + (a.category === current.category ? 1 : 0);
  return articles
    .filter((a) => a.slug !== current.slug)
    .sort((a, b) => score(b) - score(a) || byDate(a, b))
    .slice(0, count);
}

/** "Mercy Wanjama" becomes "MW", for the author's round badge. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
