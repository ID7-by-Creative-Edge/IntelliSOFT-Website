import Link from "next/link";
import { WordReveal } from "@/components/ui/WordReveal";
import { Button } from "@/components/ui/Button";
import { Roll } from "@/components/ui/Roll";
import type { CaseStudiesSection } from "@/types/content";

export function CaseStudyGrid({ heading, intro, caseStudies, cta }: Omit<CaseStudiesSection, "__component">) {
  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <h2 id="work-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <p className="lede lede--narrow">{intro}</p>
      <ul className="work">
        {caseStudies.map((c) => (
          <li key={c.slug} className="work__card reveal">
            <h3>{c.title}</h3>
            <p>{c.cardText ?? c.summary}</p>
            <Link
              href={`/work/${c.slug}`}
              className="btn btn--dark work__cta"
              data-track="case-study"
              data-track-id={c.slug}
              data-track-location="work"
            >
              <Roll>{c.ctaLabel}</Roll>
            </Link>
          </li>
        ))}
      </ul>
      <div className="center">
        <Button cta={cta} location="work" />
      </div>
    </section>
  );
}
