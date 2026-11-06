import Link from "next/link";
import { FaqList, ProjectCards } from "@/components/ai/AiSections";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Button } from "@/components/ui/Button";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { SolutionPage } from "@/types/content";

/** Section heading: a coral eyebrow over the title. */
function Title({ id, eyebrow, heading }: { id: string; eyebrow?: string | null; heading: string }) {
  return (
    <>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="aisec__title">
        {heading}
      </h2>
    </>
  );
}

/** Pale intro: label, headline, one line, the buttons, small facts and the picture. The breadcrumb row follows it. */
export function SolutionHero({ page }: { page: SolutionPage }) {
  return (
    <section className="solhero" aria-labelledby="sol-h1">
      <div className="solhero__grid">
        <div className="solhero__copy">
          {page.eyebrow && <p className="eyebrow">{page.eyebrow}</p>}
          <h1 id="sol-h1" className="solhero__title">
            <WordReveal text={page.heading} />
          </h1>
          {page.intro && <p className="solhero__intro">{page.intro}</p>}
          <div className="solhero__ctas">
            <Button cta={page.cta} location="solution_hero" arrow />
            {page.ctaSecondary && <Button cta={page.ctaSecondary} location="solution_hero" />}
          </div>
          {!!page.badges?.length && (
            <ul className="solhero__badges">
              {page.badges.map((b) => (
                <li key={b.text}>{b.text}</li>
              ))}
            </ul>
          )}
        </div>
        {page.image && (
          <figure className="solhero__media">
            <SiteImage src={page.image.url} alt={page.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 46vw" priority />
          </figure>
        )}
      </div>
    </section>
  );
}

/** "The problem": the headline the page argues from, with an optional paragraph. */
export function Problem({ page }: { page: SolutionPage }) {
  if (!page.problemHeading) return null;
  return (
    <section className="aisec" aria-labelledby="sol-problem-h">
      <div className="aisec__inner reveal">
        <Title id="sol-problem-h" eyebrow={page.problemEyebrow} heading={page.problemHeading} />
        {page.problemText && <p className="solpage__lede">{page.problemText}</p>}
      </div>
    </section>
  );
}

/**
 * "What we deliver" / "What's inside": cards. Cards with a line of text sit on white as pale cards; plain labels sit
 * on the soft grey band as white cards, as in the two designs.
 */
export function Deliver({ page }: { page: SolutionPage }) {
  const items = page.deliver ?? [];
  if (!page.deliverHeading || items.length === 0) return null;
  const withText = items.some((i) => i.text);
  return (
    <section className={`aisec${withText ? "" : " aisec--soft"}`} aria-labelledby="sol-deliver-h">
      <div className="aisec__inner reveal">
        <Title id="sol-deliver-h" eyebrow={page.deliverEyebrow} heading={page.deliverHeading} />
        <ul className={`solcards${withText ? " solcards--text" : ""}`}>
          {items.map((i) => (
            <li key={i.title} className="solcards__card">
              <h3>{i.title}</h3>
              {i.text && <p>{i.text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** On a category page: the solutions in the category, each a card that links to the solution's own page. */
export function CategorySolutions({ page }: { page: SolutionPage }) {
  const items = page.solutions ?? [];
  if (!page.solutionsHeading || items.length === 0) return null;
  return (
    <section className="aisec aisec--mist" aria-labelledby="sol-list-h">
      <div className="aisec__inner reveal">
        <Title id="sol-list-h" eyebrow={page.solutionsEyebrow} heading={page.solutionsHeading} />
        <ul className="solcards solcards--text solcards--links">
          {items.map((s) => (
            <li key={s.url}>
              <Link href={s.url} className="solcards__card" data-track="solution_item" data-track-id={s.url} data-track-location="solution_category">
                <h3>{s.title}</h3>
                {s.text && <p>{s.text}</p>}
                <span className="solcards__go" aria-hidden="true">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "How we implement": numbered steps in a row, each joined to the next by a line. */
export function Steps({ page }: { page: SolutionPage }) {
  const items = page.steps ?? [];
  if (!page.stepsHeading || items.length === 0) return null;
  return (
    <section className="aisec aisec--mist" aria-labelledby="sol-steps-h">
      <div className="aisec__inner reveal">
        <Title id="sol-steps-h" eyebrow={page.stepsEyebrow} heading={page.stepsHeading} />
        <ol className="solsteps">
          {items.map((s, i) => (
            <li key={s.title}>
              <span className="solsteps__top" aria-hidden="true">
                <span className="solsteps__n">{i + 1}</span>
              </span>
              <h3>{s.title}</h3>
              {s.text && <p>{s.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** "Featured work" / "Where it runs": project cards, two across when there are four. */
export function Projects({ page }: { page: SolutionPage }) {
  const projects = page.projects ?? [];
  if (!page.projectsHeading || projects.length === 0) return null;
  return (
    <section className="aisec" aria-labelledby="sol-projects-h">
      <div className="aisec__inner">
        <header className="aisec__head reveal">
          <div>
            <Title id="sol-projects-h" eyebrow={page.projectsEyebrow} heading={page.projectsHeading} />
          </div>
          {page.projectsCta && <Button cta={page.projectsCta} location="solution_projects" arrow />}
        </header>
        <ProjectCards projects={projects} linkLabel={page.projectLinkLabel ?? undefined} pairs={projects.length === 4} />
      </div>
    </section>
  );
}

/** What staff say: quote cards on a pale band. */
export function Quotes({ page }: { page: SolutionPage }) {
  const quotes = page.quotes ?? [];
  if (quotes.length === 0) return null;
  return (
    <section className="aisec aisec--tint" aria-label="What staff say">
      <ul className="aisec__inner solquotes">
        {quotes.map((q) => (
          <li key={q.name} className="reveal">
            <blockquote>
              <p>{`“${q.quote}”`}</p>
              <footer>
                <strong>{q.name}</strong>
                <span>{q.role}</span>
              </footer>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** "Planning a ... system": the questions, all closed to begin with. */
export function SolutionQuestions({ page }: { page: SolutionPage }) {
  const faqs = page.faqs ?? [];
  if (!page.faqHeading || faqs.length === 0) return null;
  return (
    <section className="aisec" aria-labelledby="sol-faq-h">
      <div className="aisec__inner aifaq reveal">
        <div>
          <Title id="sol-faq-h" eyebrow={page.faqEyebrow} heading={page.faqHeading} />
        </div>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}
