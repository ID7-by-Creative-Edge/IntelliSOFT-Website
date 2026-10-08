import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/ui/WordReveal";
import type { CaseStudiesPage } from "@/types/content";

/** "Built for real health systems": a light panel with a statement on the left and three short points on the right. */
export function ExpertiseBand({ page }: { page: CaseStudiesPage }) {
  return (
    <section className="section section--wide" aria-labelledby="band-h">
      <div className="band">
        <div className="band__lead">
          {page.bandEyebrow && <p className="eyebrow">{page.bandEyebrow}</p>}
          <h2 id="band-h" className="band__title">
            <WordReveal text={page.bandHeading} />
          </h2>
          {page.bandText && <p className="band__text">{page.bandText}</p>}
          {page.bandCta && <Button cta={page.bandCta} location="work_band" arrow />}
        </div>
        <ul className="band__list">
          {(page.bandItems ?? []).map((it) => (
            <li key={it.label} className="reveal">
              <h3>{it.label}</h3>
              <p>{it.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
