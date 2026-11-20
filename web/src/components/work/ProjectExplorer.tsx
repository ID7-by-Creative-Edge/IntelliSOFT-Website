"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Dropdown } from "@/components/ui/Dropdown";
import { Roll } from "@/components/ui/Roll";
import { track } from "@/lib/analytics/track";
import { areaOptions, inArea } from "@/lib/project-areas";
import { matchesQuery, searchWords } from "@/lib/project-search";
import { glideToElement } from "@/lib/scroll";
import type { CaseStudy } from "@/types/content";
import { WorkCard } from "./WorkCard";

const PAGE_SIZE = 12;
const SEARCH_TRACK_DELAY_MS = 1200;

type Filters = { country: string; solution: string; area: string; partner: string };
const NONE: Filters = { country: "", solution: "", area: "", partner: "" };

const distinct = (values: (string | null | undefined)[]) =>
  [...new Set(values.filter((v): v is string => !!v))].sort((a, b) => a.localeCompare(b)).map((v) => ({ value: v, label: v }));

/**
 * "Find a comparable project": four drop-downs, "All work / Case studies" chips, the project grid, a note and
 * (once there are more than 12 projects) page numbers. Filtering happens in the browser, instantly.
 */
export function ProjectExplorer({
  label,
  selectionNote,
  totalLabel,
  studies,
}: {
  label?: string | null;
  selectionNote?: string | null;
  totalLabel?: string | null;
  studies: CaseStudy[];
}) {
  const uid = useId();
  const [filters, setFilters] = useState<Filters>(NONE);
  const [query, setQuery] = useState("");
  const [onlyCaseStudies, setOnlyCaseStudies] = useState(false);
  const [page, setPage] = useState(1);
  const section = useRef<HTMLElement>(null);
  const pageTurned = useRef(false);

  const options = useMemo(
    () => ({
      country: distinct(studies.map((s) => s.filterCountry)),
      solution: distinct(studies.map((s) => s.filterSolution)),
      area: areaOptions(studies.map((s) => s.filterArea)),
      partner: distinct(studies.map((s) => s.filterPartner)),
    }),
    [studies],
  );

  const words = useMemo(() => new Map(studies.map((s) => [s.slug, searchWords(s)])), [studies]);

  const shown = useMemo(
    () =>
      studies.filter(
        (s) =>
          (!onlyCaseStudies || s.isCaseStudy) &&
          (!filters.country || s.filterCountry === filters.country) &&
          (!filters.solution || s.filterSolution === filters.solution) &&
          inArea(s.filterArea, filters.area) &&
          (!filters.partner || s.filterPartner === filters.partner) &&
          matchesQuery(words.get(s.slug) ?? [], query),
      ),
    [studies, filters, query, words, onlyCaseStudies],
  );

  // Record what visitors look for once they stop typing, not on every key.
  useEffect(() => {
    const term = query.trim();
    if (!term) return;
    const timer = setTimeout(() => track("cta_click", { cta_id: "work_search", cta_text: term, location: "work" }), SEARCH_TRACK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const searching = query.trim() !== "";
  const active = Object.values(filters).filter(Boolean).length + (searching ? 1 : 0) + (onlyCaseStudies ? 1 : 0);
  const pages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const gridKey = `${current}|${onlyCaseStudies}|${Object.values(filters).join("|")}`;
  const from = shown.length ? (current - 1) * PAGE_SIZE + 1 : 0;

  // A later page can be shorter, which would leave the visitor at the footer: take them back to the top of the list.
  const goToPage = (n: number) => {
    pageTurned.current = true;
    setPage(n);
  };
  useEffect(() => {
    if (!pageTurned.current || !section.current) return;
    pageTurned.current = false;
    glideToElement(section.current);
  }, [current]);

  const set = (key: keyof Filters) => (value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
    track("cta_click", { cta_id: "work_filter", cta_text: `${key}: ${value || "all"}`, location: "work" });
  };
  const chooseScope = (caseStudiesOnly: boolean) => {
    setOnlyCaseStudies(caseStudiesOnly);
    setPage(1);
    track("cta_click", { cta_id: "work_filter", cta_text: `scope: ${caseStudiesOnly ? "case studies" : "all work"}`, location: "work" });
  };
  const reset = () => {
    setFilters(NONE);
    setQuery("");
    setOnlyCaseStudies(false);
    setPage(1);
  };

  const select = (key: keyof Filters, text: string, all: string) => (
    <div className="wx__field">
      <label htmlFor={`${uid}-${key}`}>{text}</label>
      <Dropdown
        id={`${uid}-${key}`}
        value={filters[key]}
        onChange={set(key)}
        options={[{ value: "", label: all }, ...options[key]]}
      />
    </div>
  );

  // page numbers: first, the ones around the current page, last, with "…" for the gaps
  const numbers: (number | "gap")[] = [];
  for (let n = 1; n <= pages; n++) {
    if (n === 1 || n === pages || Math.abs(n - current) <= 1) numbers.push(n);
    else if (numbers[numbers.length - 1] !== "gap") numbers.push("gap");
  }

  return (
    <section className="wx" aria-label="Projects" ref={section}>
      <div className="wx__inner">
        <div className="wx__top">
          <p className="wx__label">{label ?? "Find a comparable project"}</p>
          <button type="button" className="wx__reset" onClick={reset}>
            Reset filters
          </button>
        </div>

        <div className="wx__search">
          <svg className="wx__searchicon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className="wx__searchinput"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects by name, country, partner or technology"
            aria-label="Search projects"
            autoComplete="off"
          />
        </div>

        <div className="wx__filters">
          {select("country", "Country", "All countries")}
          {select("solution", "Solution Type", "All solution types")}
          {select("area", "Category", "All categories")}
          {select("partner", "Partner/Funder", "All partners & funders")}
        </div>

        <div className="wx__bar">
          <div className="insbar__chips" role="group" aria-label="Type of work">
            <button type="button" className="inschip" aria-pressed={!onlyCaseStudies} onClick={() => chooseScope(false)}>
              All work
            </button>
            <button type="button" className="inschip" aria-pressed={onlyCaseStudies} onClick={() => chooseScope(true)}>
              Case studies
            </button>
          </div>
          <p className="wx__status" role="status" aria-live="polite">
            {active ? `${shown.length} matching projects` : "No filters selected"} · {selectionNote ?? "Browse selected work below"}
          </p>
        </div>

        {visible.length > 0 ? (
          // A new key makes the cards enter afresh on each page turn or filter change (not on every typed letter).
          <ul className="wgrid" key={gridKey}>
            {visible.map((s) => (
              <WorkCard key={s.slug} study={s} />
            ))}
          </ul>
        ) : (
          <div className="wx__empty">
            <p>{searching ? `No projects match “${query.trim()}” with these filters.` : "No projects match those filters."}</p>
            <button type="button" className="btn btn--outline" onClick={reset}>
              <Roll>Clear search and filters</Roll>
            </button>
          </div>
        )}

        <p className="wx__note">A selection from 70+ projects in 25+ countries. Ask us for a project brief with references and delivery scope.</p>

        {pages > 1 && (
          <nav className="wx__pager" aria-label="Pages">
            <button type="button" className="wx__pg wx__pg--wide" disabled={current === 1} onClick={() => goToPage(current - 1)}>
              <ArrowRight size={14} />
              Previous
            </button>
            {numbers.map((n, i) =>
              n === "gap" ? (
                <span key={`g${i}`} className="wx__pg wx__pg--gap" aria-hidden="true">
                  …
                </span>
              ) : (
                <button key={n} type="button" className={`wx__pg${n === current ? " is-on" : ""}`} aria-current={n === current ? "page" : undefined} onClick={() => goToPage(n)}>
                  {n}
                </button>
              ),
            )}
            <button type="button" className="wx__pg wx__pg--wide" disabled={current === pages} onClick={() => goToPage(current + 1)}>
              Next
              <ArrowRight size={14} />
            </button>
          </nav>
        )}
        <p className="wx__count">
          {shown.length ? `Showing ${from}–${from + visible.length - 1} of ${active ? shown.length : (totalLabel ?? shown.length)} projects` : "Showing 0 projects"}
        </p>
      </div>
    </section>
  );
}
