import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { ProjectSolution } from "@/lib/project-solutions";
import type { ContactDetail } from "@/types/content";

/** Left column of a case study: "Project at a glance", the solutions the project belongs to, and a short call to action. */
export function CaseAside({
  facts,
  solutions,
  ctaHeading,
  ctaText,
}: {
  facts: ContactDetail[];
  solutions: ProjectSolution[];
  ctaHeading: string;
  ctaText?: string | null;
}) {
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
