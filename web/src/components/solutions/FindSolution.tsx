import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Button } from "@/components/ui/Button";
import type { SolutionsPage } from "@/types/content";
import { SolutionIcon } from "./SolutionIcon";

/** "Find the right solution": three starting points (government, donor programme, hospital) and a Talk to Us button. */
export function FindSolution({ page }: { page: SolutionsPage }) {
  return (
    <section className="solfind" aria-labelledby="solfind-h">
      <div className="solfind__inner reveal">
        <div className="solfind__head">
          <div>
            {page.findEyebrow && <p className="eyebrow">{page.findEyebrow}</p>}
            <h2 id="solfind-h" className="solfind__title">
              {page.findHeading}
            </h2>
            {page.findText && <p className="solfind__text">{page.findText}</p>}
          </div>
          {page.findCta && <Button cta={page.findCta} location="solutions_find" arrow />}
        </div>

        <ul className="solfind__cards">
          {(page.findCards ?? []).map((c) => (
            <li key={c.title} className="solcard">
              <span className="solcard__icon">
                <SolutionIcon name={c.icon} size={28} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.tags && c.tags.length > 0 && (
                <ul className="solchips solchips--white">
                  {c.tags.map((t) => (
                    <li key={t.text}>{t.text}</li>
                  ))}
                </ul>
              )}
              {c.linkUrl && (
                <Link
                  href={c.linkUrl}
                  className="solcard__link"
                  data-track="solutions_context"
                  data-track-id={c.title}
                  data-track-location="solutions_find"
                >
                  <span>{c.linkLabel ?? "View relevant work"}</span>
                  <ArrowRight size={16} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
