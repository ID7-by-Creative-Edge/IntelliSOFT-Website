import Link from "next/link";
import { VideoModal } from "@/components/sections/VideoModal";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Button } from "@/components/ui/Button";
import { PointerGlow } from "@/components/ui/PointerGlow";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { AiHealthPage, AiProject, ContactDetail } from "@/types/content";

/** Teal intro: the label, the headline, one line, two buttons and the demo video's poster. */
export function AiHero({ page }: { page: AiHealthPage }) {
  const demo = page.videoUrl ? { src: page.videoUrl, title: page.videoButtonLabel ?? "Watch the demo" } : null;
  return (
    <section className="whero whero--aud aihero" aria-labelledby="ai-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />
      <div className="whero__inner">
        <div className="aihero__grid">
          <div className="aihero__copy">
            {page.eyebrow && <p className="whero__eyebrow">{page.eyebrow}</p>}
            <h1 id="ai-h1" className="whero__title whero__title--aud">
              <WordReveal text={page.heading} />
            </h1>
            {page.intro && <p className="aud__intro">{page.intro}</p>}
            <div className="aud__ctas">
              <Button cta={page.cta} location="ai_hero" arrow />
              {demo && <VideoModal videoId="ai-health-demo-button" src={demo.src} title={demo.title} label={demo.title} />}
            </div>
          </div>
          {page.poster && demo && (
            <figure className="aihero__media">
              <SiteImage src={page.poster.url} alt={page.poster.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 46vw" priority />
              <VideoModal videoId="ai-health-demo" src={demo.src} title={demo.title} />
              {page.posterCaption && <figcaption>{page.posterCaption}</figcaption>}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}

/** "How we build AI responsibly": four short principles. */
export function Approach({ page }: { page: AiHealthPage }) {
  return (
    <section className="aisec aisec--soft" aria-labelledby="ai-approach-h">
      <div className="aisec__inner reveal">
        {page.approachEyebrow && <p className="eyebrow">{page.approachEyebrow}</p>}
        <h2 id="ai-approach-h" className="aisec__title">
          {page.approachHeading}
        </h2>
        <ul className="aicards">
          {page.approachCards.map((c) => (
            <li key={c.title} className="aicards__card">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The project cards: a picture, a tag and client, the title and a line; the link shows only when the project has a page. */
export function ProjectCards({ projects, linkLabel = "Read the project", pairs = false }: { projects: AiProject[]; linkLabel?: string; pairs?: boolean }) {
  return (
    <ul className={`aiwork${pairs ? " aiwork--pairs" : ""}`}>
      {projects.map((p) => (
        <li key={p.title} className="aiwork__card reveal">
          <div className="aiwork__img">{p.image && <SiteImage src={p.image.url} alt={p.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 30vw" />}</div>
          <p className="aiwork__meta">
            <span className="aiwork__tag">{p.tag}</span>
            <small>{p.client}</small>
          </p>
          <h3>{p.title}</h3>
          <p className="aiwork__text">{p.text}</p>
          {p.url && (
            <Link href={p.url} className="news__more">
              {linkLabel} <ArrowRight size={12} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Questions that all start closed; each is an independent toggle. */
export function FaqList({ faqs }: { faqs: ContactDetail[] }) {
  return (
    <div className="aifaq__list">
      {faqs.map((f) => (
        <details key={f.label}>
          <summary>
            <span>{f.label}</span>
            <span className="cfaq__icon" aria-hidden="true" />
          </summary>
          <p>{f.value}</p>
        </details>
      ))}
    </div>
  );
}

/** "AI projects running in Kenyan health facilities today": three project cards. */
export function Work({ page }: { page: AiHealthPage }) {
  return (
    <section className="aisec" aria-labelledby="ai-work-h">
      <div className="aisec__inner">
        <header className="aisec__head reveal">
          <div>
            {page.workEyebrow && <p className="eyebrow">{page.workEyebrow}</p>}
            <h2 id="ai-work-h" className="aisec__title">
              {page.workHeading}
            </h2>
          </div>
          {page.workCta && <Button cta={page.workCta} location="ai_work" arrow />}
        </header>
        <ProjectCards projects={page.projects} />
      </div>
    </section>
  );
}

/** "Before you fund or deploy health AI": the questions partners ask. Every answer starts closed; each is an independent toggle. */
export function Questions({ page }: { page: AiHealthPage }) {
  return (
    <section className="aisec aisec--mist" aria-labelledby="ai-faq-h">
      <div className="aisec__inner aifaq reveal">
        <div>
          {page.faqEyebrow && <p className="eyebrow">{page.faqEyebrow}</p>}
          <h2 id="ai-faq-h" className="aisec__title">
            {page.faqHeading}
          </h2>
        </div>
        <FaqList faqs={page.faqs} />
      </div>
    </section>
  );
}
