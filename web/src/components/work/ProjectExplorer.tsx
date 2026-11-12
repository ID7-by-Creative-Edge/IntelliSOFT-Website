"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Dropdown } from "@/components/ui/Dropdown";
import { Roll } from "@/components/ui/Roll";
import { track } from "@/lib/analytics/track";
import { jumpToElement } from "@/lib/scroll";
import type { CaseStudy } from "@/types/content";
import { WorkCard } from "./WorkCard";

const PAGE_SIZE = 12;

type Filters = { country: string; solution: string; area: string; partner: string };
const NONE: Filters = { country: "", solution: "", area: "", partner: "" };

const distinct = (values: (string | null | undefined)[]) =>
  [...new Set(values.filter((v): v is string => !!v))].sort((a, b) => a.localeCompare(b));

/**
 * "Find a comparable project": four drop-downs, "All projects / Case studies" chips, the project grid, a note and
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
  const [onlyStories, setOnlyStories] = useState(false);
  const [page, setPage] = useState(1);
  const section = useRef<HTMLElement>(null);
  const pageTurned = useRef(false);

  const options = useMemo(
    () => ({
      country: distinct(studies.map((s) => s.filterCountry)),
      solution: distinct(studies.map((s) => s.filterSolution)),
      area: distinct(studies.map((s) => s.filterArea)),
      partner: distinct(studies.map((s) => s.filterPartner)),
    }),
    [studies],
  );

  const shown = useMemo(
    () =>
      studies.filter(
        (s) =>
          (!filters.country || s.filterCountry === filters.country) &&
          (!filters.solution || s.filterSolution === filters.solution) &&
          (!filters.area || s.filterArea === filters.area) &&
          (!filters.partner || s.filterPartner === filters.partner) &&
          (!onlyStories || !!s.story?.length),
      ),
    [studies, filters, onlyStories],
  );

  const active = Object.values(filters).filter(Boolean).length;
  const pages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const from = shown.length ? (current - 1) * PAGE_SIZE + 1 : 0;

  // A later page can be shorter, which would leave the visitor at the footer: take them back to the top of the list.
  const goToPage = (n: number) => {
    pageTurned.current = true;
    setPage(n);
  };
  useEffect(() => {
    if (!pageTurned.current || !section.current) return;
    pageTurned.current = false;
    jumpToElement(section.current);
  }, [current]);

  const set = (key: keyof Filters) => (value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
    track("cta_click", { cta_id: "work_filter", cta_text: `${key}: ${value || "all"}`, location: "work" });
  };
  const reset = () => {
    setFilters(NONE);
    setOnlyStories(false);
    setPage(1);
  };

  const select = (key: keyof Filters, text: string, all: string) => (
    <div className="wx__field">
      <label htmlFor={`${uid}-${key}`}>{text}</label>
      <Dropdown
        id={`${uid}-${key}`}
        value={filters[key]}
        onChange={set(key)}
        options={[{ value: "", label: all }, ...options[key].map((o) => ({ value: o, label: o }))]}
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

        <div className="wx__filters">
          {select("country", "Country", "All countries")}
          {select("solution", "Solution Type", "All solution types")}
          {select("area", "Health Area", "All health areas")}
          {select("partner", "Partner/Funder", "All partners & funders")}
        </div>

        <div className="wx__bar">
          <div className="wx__chips" role="group" aria-label="Show">
            <button
              type="button"
              className={`wx__chip${!onlyStories ? " is-on" : ""}`}
              aria-pressed={!onlyStories}
              onClick={() => {
                setOnlyStories(false);
                setPage(1);
              }}
            >
              All projects
            </button>
            <button
              type="button"
              className={`wx__chip${onlyStories ? " is-on" : ""}`}
              aria-pressed={onlyStories}
              onClick={() => {
                setOnlyStories(true);
                setPage(1);
              }}
            >
              Case studies
            </button>
          </div>
          <p className="wx__status" role="status" aria-live="polite">
            {active || onlyStories ? `${shown.length} matching projects` : "No filters selected"} · {selectionNote ?? "Browse selected work below"}
          </p>
        </div>

        {visible.length > 0 ? (
          <ul className="wgrid">
            {visible.map((s) => (
              <WorkCard key={s.slug} study={s} />
            ))}
          </ul>
        ) : (
          <div className="wx__empty">
            <p>No projects match those filters.</p>
            <button type="button" className="btn btn--outline" onClick={reset}>
              <Roll>Reset filters</Roll>
            </button>
          </div>
        )}

        <p className="wx__note">A selection from 50+ projects in 20+ countries. Ask us for a project brief with references and delivery scope.</p>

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
          {shown.length ? `Showing ${from}–${from + visible.length - 1} of ${active || onlyStories ? shown.length : (totalLabel ?? shown.length)} projects` : "Showing 0 projects"}
        </p>
      </div>
    </section>
  );
}
