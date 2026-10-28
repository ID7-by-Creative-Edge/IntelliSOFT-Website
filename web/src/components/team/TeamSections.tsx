import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PointerGlow } from "@/components/ui/PointerGlow";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { TeamGroup, TeamMember, TeamPage } from "@/types/content";

const initials = (name: string) =>
  name
    .replace(/'/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Teal intro: breadcrumb, label and the headline. */
export function TeamHero({ page }: { page: TeamPage }) {
  return (
    <section className="whero teamhero" aria-labelledby="team-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />
      <div className="whero__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li aria-current="page">
              <span>Our team</span>
            </li>
          </ol>
        </nav>
        {page.eyebrow && <p className="whero__eyebrow">{page.eyebrow}</p>}
        <h1 id="team-h1" className="whero__title teamhero__title">
          <WordReveal text={page.heading} />
        </h1>
      </div>
    </section>
  );
}

function Member({ m }: { m: TeamMember }) {
  return (
    <li className="tm__member">
      <div className={`tm__photo${m.photo ? "" : " is-initials"}`}>
        {m.photo ? (
          <SiteImage src={m.photo.url} alt={m.photo.alternativeText ?? m.name} fill sizes="(max-width: 700px) 50vw, 20vw" />
        ) : (
          <span aria-hidden="true">{initials(m.name)}</span>
        )}
      </div>
      <h3>{m.name}</h3>
      {m.role && <p>{m.role}</p>}
    </li>
  );
}

/** One group of people (a label, a heading, a line about what they do, and their portraits). */
export function Group({ group, index }: { group: TeamGroup; index: number }) {
  const id = `group-${index}`;
  return (
    <section className={`tm tm--${group.tone === "mist" ? "mist" : "white"}`} aria-labelledby={id}>
      <div className="tm__inner reveal">
        {group.eyebrow && <p className="tm__eyebrow">{group.eyebrow}</p>}
        <h2 id={id} className="tm__title">
          {group.heading}
        </h2>
        {group.intro && <p className="tm__intro">{group.intro}</p>}
        <ul className={`tm__grid${group.layout === "large" ? " tm__grid--large" : ""}`}>
          {group.members.map((m) => (
            <Member key={m.name} m={m} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Want to work with us?" */
export function CareersBand({ page }: { page: TeamPage }) {
  if (!page.ctaHeading) return null;
  return (
    <section className="tm tm--mist tm--band" aria-labelledby="tm-cta-h">
      <div className="tm__inner">
        <div className="tm__cta">
          <div>
            {page.ctaEyebrow && <p className="tm__ctaeyebrow">{page.ctaEyebrow}</p>}
            <h2 id="tm-cta-h">{page.ctaHeading}</h2>
          </div>
          {page.cta && <Button cta={page.cta} location="team_closing" arrow />}
        </div>
      </div>
    </section>
  );
}
