import Link from "next/link";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { SolutionsPage } from "@/types/content";
import { SolutionIcon } from "./SolutionIcon";

/** Teal intro of /solutions: the headline, a short intro, and one button per layer that scrolls to it. */
export function SolutionsHero({ page }: { page: SolutionsPage }) {
  const lines = page.heading.split("\n");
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
            {lines.map((line, i) => (
              <span key={i} className="whero__line">
                <WordReveal text={line} />
              </span>
            ))}
          </h1>
          <div className="solhero__intro">
            <p>{page.intro}</p>
            {page.introNote && <p className="solhero__note">{page.introNote}</p>}
          </div>
        </div>

        <ul className="solhero__tabs" aria-label="The five layers">
          {page.layers.map((l) => (
            <li key={l.slug}>
              <Link href={`#${l.slug}`} data-track="solutions_layer" data-track-id={l.slug} data-track-location="solutions_hero">
                <SolutionIcon name={l.icon} size={20} />
                <span>{l.shortName ?? l.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
