import { WordReveal } from "@/components/ui/WordReveal";
import type { StoryBlock } from "@/types/content";

const paragraphs = (text: string) => text.split(/\n\s*\n/).filter(Boolean);

/** The up-and-to-the-right arrow in front of each outcome. */
function Outcome() {
  return (
    <svg className="sbul__icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Builds the story column of a case study from the blocks editors arrange in the CMS. */
export function StoryBlocks({ blocks }: { blocks: StoryBlock[] }) {
  return (
    <div className="story">
      {blocks.map((b, i) => {
        switch (b.__component) {
          case "story.text-block":
            return (
              <section key={i} id={b.anchor} className="ssec" aria-labelledby={`${b.anchor}-h`}>
                {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
                <h2 id={`${b.anchor}-h`} className="ssec__h">
                  <WordReveal text={b.heading} />
                </h2>
                {paragraphs(b.body).map((p, k) => (
                  <p key={k} className={b.lead ? "ssec__lead" : "ssec__p"}>
                    {p}
                  </p>
                ))}
                {b.ruleBelow && <hr className="ssec__rule" />}
              </section>
            );

          case "story.cards-pair":
            return (
              <div key={i} className="scards reveal">
                {b.cards.map((c) => (
                  <div key={c.title} className="scards__card">
                    {c.eyebrow && <p className="eyebrow">{c.eyebrow}</p>}
                    <h3>{c.title}</h3>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            );

          case "story.connection":
            return (
              <div key={i} className="sconn reveal">
                {b.eyebrow && <p className="sconn__eyebrow">{b.eyebrow}</p>}
                <ul className="sconn__nodes">
                  {b.nodes.map((n) => (
                    <li key={n.title} className={n.highlighted ? "is-hot" : undefined}>
                      <strong>{n.title}</strong>
                      {n.subtitle && <span>{n.subtitle}</span>}
                    </li>
                  ))}
                </ul>
                {b.note && <p className="sconn__note">{b.note}</p>}
              </div>
            );

          case "story.bullet-list":
            return (
              <section key={i} id={b.anchor} className="ssec" aria-labelledby={`${b.anchor}-h`}>
                {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
                <h2 id={`${b.anchor}-h`} className="ssec__h">
                  <WordReveal text={b.heading} />
                </h2>
                {b.intro && <p className="ssec__p">{b.intro}</p>}
                <ul className="sbul">
                  {b.items.map((it) => (
                    <li key={it.text}>
                      <Outcome />
                      {it.text}
                    </li>
                  ))}
                </ul>
                {b.footnote && <p className="ssec__foot">{b.footnote}</p>}
              </section>
            );

          case "story.pull-quote":
            return (
              <blockquote key={i} className="squote reveal">
                <p className="squote__h">{b.heading}</p>
                {b.text && <p className="squote__t">{b.text}</p>}
              </blockquote>
            );
        }
      })}
    </div>
  );
}
