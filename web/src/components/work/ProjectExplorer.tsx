"use client";

import { useId, useMemo, useState } from "react";
import { WordReveal } from "@/components/ui/WordReveal";
import { track } from "@/lib/analytics/track";
import type { CaseStudy } from "@/types/content";
import { ProjectCard } from "./ProjectCard";

const ALL = "All projects";

/** Everything searchable about a project, lower-cased once. */
const haystack = (c: CaseStudy) =>
  [c.title, c.summary, c.eyebrow, c.category, c.country, ...(c.facts ?? []).map((f) => f.value)].filter(Boolean).join(" ").toLowerCase();

/**
 * "Explore our projects": filter chips (one per category) and a search box over the project grid.
 * Filtering happens in the browser, instantly, because there are only a handful of studies.
 */
export function ProjectExplorer({ eyebrow, heading, studies }: { eyebrow?: string | null; heading: string; studies: CaseStudy[] }) {
  const uid = useId();
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const s of studies) if (s.category && !seen.includes(s.category)) seen.push(s.category);
    return seen;
  }, [studies]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studies.filter((s) => (category === ALL || s.category === category) && (!q || haystack(s).includes(q)));
  }, [studies, category, query]);

  const filtered = category !== ALL || query.trim() !== "";
  const reset = () => {
    setCategory(ALL);
    setQuery("");
  };

  return (
    <section className="section section--wide explorer" aria-labelledby={`${uid}-h`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={`${uid}-h`} className="explorer__title">
        <WordReveal text={heading} />
      </h2>

      <div className="explorer__bar">
        <div className="chips" role="group" aria-label="Filter projects by topic">
          {[ALL, ...categories].map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${category === c ? " is-active" : ""}`}
              aria-pressed={category === c}
              onClick={() => {
                setCategory(c);
                track("cta_click", { cta_id: "work_filter", cta_text: c, location: "work" });
              }}
            >
              {c}
              {c === ALL && <span className="chip__count">{studies.length}</span>}
            </button>
          ))}
        </div>

        <div className="search">
          <svg className="search__icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M12.2 12.2 16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <label htmlFor={`${uid}-q`} className="sr-only">
            Search projects
          </label>
          <input
            id={`${uid}-q`}
            type="search"
            className="search__input"
            placeholder="Search projects"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {shown.length > 0 ? (
        <ul className="pgrid">
          {shown.map((s) => (
            <ProjectCard key={s.slug} study={s} location="work_list" />
          ))}
        </ul>
      ) : (
        <div className="explorer__empty">
          <p>No projects match that search.</p>
          <button type="button" className="btn btn--outline" onClick={reset}>
            Show all projects
          </button>
        </div>
      )}

      <p className="explorer__count" role="status" aria-live="polite">
        {filtered ? `Showing ${shown.length} of ${studies.length} projects` : `Showing all ${studies.length} projects`}
      </p>
    </section>
  );
}
