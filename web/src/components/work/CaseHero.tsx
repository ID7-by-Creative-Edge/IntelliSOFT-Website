import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { CaseStudy } from "@/types/content";

/** Titles longer than this (characters) are set smaller so they do not run to five or six lines. */
const LONG_TITLE = 70;

/** Teal intro of a case study: the project title, and a small "project spotlight" on the right. */
export function CaseHero({ study }: { study: CaseStudy }) {
  return (
    <section className="whero whero--case" aria-labelledby="case-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />

      <div className="whero__inner">
        <div className={`whero__head whero__head--case${study.spotlightTitle ? "" : " whero__head--solo"}`}>
          <h1 id="case-h1" className={`whero__title whero__title--case${study.title.length > LONG_TITLE ? " whero__title--long" : ""}`}>
            <WordReveal text={study.title} />
          </h1>
          {study.spotlightTitle && (
            <aside className="spot" aria-label="Project spotlight">
              <p className="spot__label">Project spotlight</p>
              <p className="spot__title">{study.spotlightTitle}</p>
              {study.spotlightText && <p className="spot__text">{study.spotlightText}</p>}
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
