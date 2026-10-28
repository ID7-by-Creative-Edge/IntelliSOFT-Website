import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { PointerGlow } from "@/components/ui/PointerGlow";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { AudienceHero as Hero } from "@/types/content";
import { AudienceIcon } from "./AudienceIcon";

/** The row of boxes joined by small arrows (the "journey" in the dark panels). */
export function FlowBoxes({ steps }: { steps: string[] }) {
  // boxes share the width equally; each arrow takes only what it needs
  const columns = steps.map(() => "minmax(0, 1fr)").join(" auto ");
  return (
    <ol className="aflow" style={{ gridTemplateColumns: columns }}>
      {steps.flatMap((s, i) => [
        <li key={s} className="aflow__box">
          {s}
        </li>,
        ...(i < steps.length - 1 ? [<li key={`${s}-arrow`} className="aflow__arrow" aria-hidden="true"><ArrowRight size={16} /></li>] : []),
      ])}
    </ol>
  );
}

/** Dark panel with a centre box joined to four others ("A connected information landscape"). */
function NetworkPanel({ hero }: { hero: Hero }) {
  const nodes = hero.panelNodes ?? [];
  const center = nodes.find((n) => n.highlighted);
  const rest = nodes.filter((n) => !n.highlighted).slice(0, 4);
  return (
    <div className="aside-stack">
      <aside className="apanel" aria-label={hero.panelEyebrow ?? "Concept"}>
        {hero.panelEyebrow && <p className="apanel__eyebrow">{hero.panelEyebrow}</p>}
        <div className="anet">
          <svg className="anet__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M44.9 50L14.4 15M44.9 50L74.6 15M44.9 50L14.4 85M44.9 50L74.6 85" />
          </svg>
          {center && <p className="anet__node anet__node--center">{center.title}</p>}
          {rest.map((n, i) => (
            <p key={n.title} className={`anet__node anet__node--${i + 1}`}>
              {n.title}
            </p>
          ))}
        </div>
        {hero.panelNote && <p className="apanel__note">{hero.panelNote}</p>}
      </aside>
      {hero.calloutText && (
        <div className="acallout">
          <span className="acallout__ico">
            <AudienceIcon name="bank" size={30} />
          </span>
          <p>{hero.calloutText}</p>
        </div>
      )}
    </div>
  );
}

/** Dark panel with a heading and a row of boxes ("From a question to usable information"). */
function FlowPanel({ hero }: { hero: Hero }) {
  return (
    <aside className="apanel apanel--flow" aria-label={hero.panelEyebrow ?? "Concept"}>
      {hero.panelEyebrow && <p className="apanel__eyebrow">{hero.panelEyebrow}</p>}
      {hero.panelHeading && <p className="apanel__heading">{hero.panelHeading}</p>}
      <FlowBoxes steps={(hero.panelNodes ?? []).map((n) => n.title)} />
      {hero.panelNote && <p className="apanel__note">{hero.panelNote}</p>}
    </aside>
  );
}

function Photo({ hero, className = "" }: { hero: Hero; className?: string }) {
  if (!hero.image) return null;
  return (
    <figure className={`aphoto ${className}`.trim()}>
      <div className="aphoto__img">
        <SiteImage src={hero.image.url} alt={hero.image.alternativeText ?? ""} fill priority sizes="(max-width: 900px) 100vw, 48vw" />
      </div>
      {hero.imageCaption && <figcaption>{hero.imageCaption}</figcaption>}
    </figure>
  );
}

/** Teal intro of a "Who we work with" page. The layout follows `hero.variant`: photo, network drawing, or photo plus flow. */
export function AudienceHero({ title, hero }: { title: string; hero: Hero }) {
  const lines = hero.heading.split("\n");
  const heading = (
    <h1 id="aud-h1" className="whero__title whero__title--aud">
      {lines.map((line, i) => (
        <span key={i} className="whero__line">
          <WordReveal text={line} />
        </span>
      ))}
    </h1>
  );
  const track = (label: string) => ({ "data-track": "cta", "data-track-id": label, "data-track-location": "audience_hero" });
  const cta = hero.ctaLabel ? (
    hero.ctaStyle === "link" ? (
      <Link href="#conversation" className="alink" {...track(hero.ctaLabel)}>
        {hero.ctaLabel}
        <ArrowRight />
      </Link>
    ) : (
      <Button cta={{ label: hero.ctaLabel, url: "#conversation", variant: "white", trackingId: hero.ctaLabel }} location="audience_hero" arrow />
    )
  ) : null;
  const secondary =
    hero.secondaryLabel && hero.secondaryUrl ? (
      <Link href={hero.secondaryUrl} className="alink" {...track(hero.secondaryLabel)}>
        {hero.secondaryLabel}
        <span aria-hidden="true">↗</span>
      </Link>
    ) : null;

  return (
    <section className={`whero whero--aud whero--aud-${hero.variant}`} aria-labelledby="aud-h1">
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
              <Link href="/#audiences">Who We Work With</Link>
            </li>
            <li aria-current="page">
              <span>{title}</span>
            </li>
          </ol>
        </nav>

        {hero.variant === "flow" ? (
          <>
            <div className="aud__flowhead">
              <div>
                {hero.eyebrow && <p className="whero__eyebrow">{hero.eyebrow}</p>}
                {heading}
              </div>
              <div className="aud__introcol">
                <p className="aud__intro">{hero.intro}</p>
                {cta && <div className="aud__ctas">{cta}</div>}
              </div>
            </div>
            <div className="aud__duo">
              <Photo hero={hero} className="aphoto--faint" />
              <FlowPanel hero={hero} />
            </div>
          </>
        ) : (
          <div className="aud__split">
            <div className="aud__copy">
              {hero.eyebrow && <p className="whero__eyebrow">{hero.eyebrow}</p>}
              {heading}
              {hero.intro && <p className="aud__intro">{hero.intro}</p>}
              {(cta || secondary) && (
                <div className="aud__ctas">
                  {cta}
                  {secondary}
                </div>
              )}
            </div>
            {hero.variant === "network" ? (
              <NetworkPanel hero={hero} />
            ) : (
              <div className="aud__media">
                <Photo hero={hero} />
                {hero.chips && hero.chips.length > 0 && (
                  <ul className="achipbar" aria-label="Focus areas">
                    {hero.chips.map((c) => (
                      <li key={c.text}>{c.text}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
