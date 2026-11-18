"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { ProjectSolution } from "@/lib/project-solutions";
import type { ContactDetail } from "@/types/content";

export interface TocItem {
  id: string;
  label: string;
}

/**
 * Left column of a case study: "Project at a glance", the solutions the project belongs to, the "In this story" menu (the entry for the section you are
 * reading turns teal as you scroll), and a short call to action.
 */
export function CaseAside({
  facts,
  solutions,
  toc,
  ctaHeading,
  ctaText,
}: {
  facts: ContactDetail[];
  solutions: ProjectSolution[];
  toc: TocItem[];
  ctaHeading: string;
  ctaText?: string | null;
}) {
  const [active, setActive] = useState(toc[0]?.id);

  useEffect(() => {
    const targets = toc.map((t) => document.getElementById(t.id)).filter((el): el is HTMLElement => Boolean(el));
    if (targets.length < 2) return;
    // a section counts as "current" while it crosses a band a little below the top of the screen
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [toc]);

  return (
    <aside className="aside">
      {facts.length > 0 && (
        <div className="glance">
          <h2 className="eyebrow">Project at a glance</h2>
          <dl>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {solutions.length > 0 && (
        <nav className="toc toc--links" aria-label="Solutions">
          <h2 className="eyebrow">Solutions</h2>
          <ul>
            {solutions.map((s) => (
              <li key={s.url}>
                <Link href={s.url}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {toc.length > 1 && (
        <nav className="toc" aria-label="In this story">
          <h2 className="eyebrow">In this story</h2>
          <ul>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className={active === t.id ? "is-active" : ""} aria-current={active === t.id ? "location" : undefined}>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="acta">
        <h2>{ctaHeading}</h2>
        {ctaText && <p>{ctaText}</p>}
        <Button
          cta={{ label: "Talk to Us", url: "/contact", variant: "primary", trackingId: "case_aside_talk" }}
          location="case_aside"
          arrow
        />
      </div>
    </aside>
  );
}
