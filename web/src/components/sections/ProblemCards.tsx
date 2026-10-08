import Image from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { ProblemCardsSection } from "@/types/content";

export function ProblemCards({ heading, intro, cards }: Omit<ProblemCardsSection, "__component">) {
  return (
    <section className="section" aria-labelledby="challenge-h">
      <h2 id="challenge-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <p className="lede">
        {intro.split("\n").map((line, i) => (
          <span key={i}>
            {line}
            <br />
          </span>
        ))}
      </p>
      <ul className="problems">
        {cards.map((c, i) => (
          <li key={i} className="problem reveal">
            <Image src={c.image.url} alt={c.image.alternativeText ?? ""} fill sizes="(max-width: 700px) 100vw, 40vw" />
            <p>
              <span className="mask">
                <span className="rise">{c.caption}</span>
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
