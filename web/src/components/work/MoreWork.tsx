import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/ui/WordReveal";
import type { CaseStudy } from "@/types/content";
import { ProjectCard } from "./ProjectCard";

/** "More of our work": the other projects, shown after a case study. */
export function MoreWork({ studies }: { studies: CaseStudy[] }) {
  if (studies.length === 0) return null;
  return (
    <section className="section section--wide" aria-labelledby="more-h">
      <div className="more">
        <div className="more__head">
          <div>
            <p className="eyebrow">Continue exploring</p>
            <h2 id="more-h" className="more__title">
              <WordReveal text="More of our work" />
            </h2>
          </div>
          <Button
            cta={{ label: "All case studies", url: "/work", variant: "primary", trackingId: "more_all_cases" }}
            location="case_more"
            arrow
          />
        </div>
        <ul className="pgrid pgrid--3">
          {studies.map((s) => (
            <ProjectCard key={s.slug} study={s} location="case_more" />
          ))}
        </ul>
      </div>
    </section>
  );
}
