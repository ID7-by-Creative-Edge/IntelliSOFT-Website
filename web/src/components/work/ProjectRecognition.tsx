import { WordReveal } from "@/components/ui/WordReveal";
import { withLinks } from "@/lib/inline-links";
import { paragraphsOf } from "@/lib/paragraphs";
import type { AboutAward } from "@/types/content";

/** "Recognition": what this project was recognised for, in the client's own words (the same text as the About page). */
export function ProjectRecognition({ items }: { items: AboutAward[] }) {
  if (items.length === 0) return null;
  return (
    <section className="section section--wide" aria-labelledby="precog-h">
      <div className="precog">
        <p className="eyebrow">Recognition</p>
        <h2 id="precog-h" className="precog__title">
          <WordReveal text="Recognised for this work" />
        </h2>
        <ul className="precog__list">
          {items.map((a) => (
            <li key={a.name} className="precog__item">
              {a.year && <p className="precog__year">{a.year}</p>}
              <h3>{a.heading ?? a.name}</h3>
              {paragraphsOf(a.text).map((paragraph) => (
                <p key={paragraph}>{withLinks(paragraph)}</p>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
