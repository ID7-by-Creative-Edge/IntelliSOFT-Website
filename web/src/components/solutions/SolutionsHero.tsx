import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { SolutionsPage } from "@/types/content";

/** Teal intro of /solutions: a label, the headline and one line on where to start. */
export function SolutionsHero({ page }: { page: SolutionsPage }) {
  return (
    <section className="whero solhero" aria-labelledby="sol-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />

      <div className="whero__inner">
        {page.eyebrow && <p className="whero__eyebrow solhero__eyebrow">{page.eyebrow}</p>}
        <div className="solhero__head">
          <h1 id="sol-h1" className="whero__title solhero__title">
            <WordReveal text={page.heading} />
          </h1>
          <div className="solhero__intro">
            <p>{page.intro}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
