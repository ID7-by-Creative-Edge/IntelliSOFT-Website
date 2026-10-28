import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { CaseStudiesPage } from "@/types/content";

/** The teal intro of /work: a small label and the big headline. */
export function WorkHero({ page }: { page: CaseStudiesPage }) {
  const lines = page.heading.split("\n");
  return (
    <section className="whero workhero" aria-labelledby="work-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />
      <div className="whero__inner">
        {page.eyebrow && <p className="whero__eyebrow">{page.eyebrow}</p>}
        <h1 id="work-h1" className="whero__title workhero__title">
          {lines.map((line, i) => (
            <span key={i} className="whero__line">
              <WordReveal text={line} />
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
