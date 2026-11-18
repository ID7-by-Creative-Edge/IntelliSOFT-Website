"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ALL, INSIGHTS_PAGE_SIZE, distinct, filterArticles, insightsQuery, parseInsightsView, type CategoryFilter, type SortOrder } from "@/lib/articles";
import { Dropdown } from "@/components/ui/Dropdown";
import { Roll } from "@/components/ui/Roll";
import type { Article } from "@/types/content";
import { ArticleCard } from "./ArticleCard";

const CHIPS: { value: CategoryFilter; label: string }[] = [
  { value: "All", label: "All" },
  { value: "News", label: "News" },
  { value: "Article", label: "Articles" },
  { value: "Event", label: "Events" },
];

/**
 * The filter bar and the "All insights" grid: chips, search, topic and country menus, sort order and "Load more".
 * Whatever is chosen is written into the address (without adding history entries), and read back from it when the page
 * is built, so Back from a story returns to the same list. The address is read here rather than on the server because
 * Next.js may show a saved copy of the page on Back, and the address is what is right.
 */
export function InsightsBrowser({ articles, heading }: { articles: Article[]; heading: string }) {
  const params = useSearchParams();
  const [initial] = useState(() => parseInsightsView(Object.fromEntries(params)));
  const [category, setCategory] = useState<CategoryFilter>(initial.category);
  const [query, setQuery] = useState(initial.query);
  const [topic, setTopic] = useState(initial.topic);
  const [country, setCountry] = useState(initial.country);
  const [sort, setSort] = useState<SortOrder>(initial.sort);
  const [limit, setLimit] = useState(initial.limit);

  // only the filters' own part of the address is ever compared or rewritten, so other parameters (a campaign tag) survive
  const written = useRef(insightsQuery(initial));
  useEffect(() => {
    const next = insightsQuery({ category, query, topic, country, sort, limit });
    if (next === written.current) return;
    written.current = next;
    // null state: that is what lets Next.js see the new address and keep it in this history entry
    window.history.replaceState(null, "", `${window.location.pathname}${next}`);
  }, [category, query, topic, country, sort, limit]);

  const topics = useMemo(() => distinct(articles, "topic"), [articles]);
  const countries = useMemo(() => distinct(articles, "country"), [articles]);
  const results = useMemo(
    () => filterArticles(articles, { category, query, topic, country, sort }),
    [articles, category, query, topic, country, sort],
  );
  const shown = results.slice(0, limit);
  const filtered = category !== ALL || query !== "" || topic !== ALL || country !== ALL;

  // any change to the filters starts the list from the top again
  const onFilter = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setLimit(INSIGHTS_PAGE_SIZE);
  };
  const reset = () => {
    setCategory("All");
    setQuery("");
    setTopic(ALL);
    setCountry(ALL);
    setLimit(INSIGHTS_PAGE_SIZE);
  };

  return (
    <>
      <div className="insbar">
        <div className="insbar__inner">
          <div className="insbar__chips" role="group" aria-label="Type of story">
            {CHIPS.map((c) => (
              <button key={c.value} type="button" className="inschip" aria-pressed={category === c.value} onClick={() => onFilter(setCategory)(c.value)}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="insbar__controls">
            <input
              type="search"
              className="insfield insfield--search"
              placeholder="Search"
              aria-label="Search insights"
              value={query}
              onChange={(e) => onFilter(setQuery)(e.target.value)}
            />
            <Dropdown
              pill
              prefix="Topic:"
              ariaLabel="Topic"
              value={topic}
              onChange={onFilter(setTopic)}
              options={[{ value: ALL, label: "All topics" }, ...topics.map((t) => ({ value: t, label: t }))]}
            />
            <Dropdown
              pill
              prefix="Country:"
              ariaLabel="Country"
              value={country}
              onChange={onFilter(setCountry)}
              options={[{ value: ALL, label: "All" }, ...countries.map((c) => ({ value: c, label: c }))]}
            />
          </div>
        </div>
      </div>

      <section className="aisec aisec--soft" aria-labelledby="ins-all-h">
        <div className="aisec__inner">
          <header className="inshead">
            <h2 id="ins-all-h" className="aisec__title">
              {category === ALL ? heading : CHIPS.find((c) => c.value === category)?.label}
            </h2>
            <Dropdown
              pill
              alignEnd
              prefix="Sort:"
              ariaLabel="Sort order"
              value={sort}
              onChange={(v) => setSort(v as SortOrder)}
              options={[
                { value: "newest", label: "Newest" },
                { value: "oldest", label: "Oldest" },
              ]}
            />
          </header>

          {shown.length ? (
            <ul className="insgrid">
              {shown.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="insempty">No insights match that search.</p>
          )}

          <div className="insmore" aria-live="polite">
            {shown.length < results.length && (
              <button type="button" className="btn btn--outline" onClick={() => setLimit((n) => n + INSIGHTS_PAGE_SIZE)}>
                <Roll>Load more insights</Roll>
              </button>
            )}
            <span>{results.length ? `Showing ${shown.length} of ${results.length}` : ""}</span>
            {filtered && (
              <button type="button" className="insmore__clear" onClick={reset}>
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
