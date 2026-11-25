import Link from "next/link";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Button } from "@/components/ui/Button";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import { CaseIllustration } from "@/components/work/CaseIllustration";
import type { AudienceBlock, AudienceLens, AudienceLogos, AudienceShowcase, Partner, RelatedCase } from "@/types/content";
import { FlowBoxes } from "./AudienceHero";
import { AudienceIcon } from "./AudienceIcon";
import { ProductGallery } from "./ProductGallery";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Section heading. `split` puts the title on the left and the paragraph on the right (the pattern the designs use for
 * Challenge, Solution lens, How we can help, Cases); otherwise everything stacks (Working together, FAQ, Conversation).
 */
function Head({
  id,
  block,
  split = false,
  light = false,
  aside,
}: {
  id: string;
  block: Pick<AudienceBlock, "eyebrow" | "heading" | "text">;
  split?: boolean;
  light?: boolean;
  aside?: React.ReactNode;
}) {
  return (
    <header className={`ahead${split ? " ahead--split" : ""}${light ? " ahead--light" : ""}`}>
      <div className="ahead__main">
        {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
        <h2 id={id} className="ahead__title">
          <WordReveal text={block.heading} />
        </h2>
        {!split && block.text && <p className="ahead__text">{block.text}</p>}
      </div>
      {split && block.text && <p className="ahead__text">{block.text}</p>}
      {aside && <div className="ahead__aside">{aside}</div>}
    </header>
  );
}

/** A full-width rounded panel (pale or brand teal) with the content column inside, like the page's teal intro. */
function Panel({ tone, labelledBy, children }: { tone: "mist" | "brand"; labelledBy: string; children: React.ReactNode }) {
  return (
    <section className={`apw apw--${tone}`} aria-labelledby={labelledBy}>
      <div className="apw__inner">{children}</div>
    </section>
  );
}

/** "The information challenge": heading and paragraph, then three columns, each with its own rule. */
export function Challenge({ block }: { block: AudienceBlock }) {
  return (
    <section className="asec" aria-labelledby="ch-h">
      <div className="asec__inner">
        <Head id="ch-h" block={block} split />
        <ol className="acols">
          {(block.items ?? []).map((it, i) => (
            <li key={it.title} className="reveal">
              <span className="acols__n">{num(i)}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** "The solution lens": a dark journey panel across the page, then three plain columns. */
export function Lens({ block }: { block: AudienceLens }) {
  return (
    <section className="asec" aria-labelledby="lens-h">
      <div className="asec__inner">
        <Head id="lens-h" block={block} split />
        <aside className="ajourney" aria-label={block.journeyEyebrow ?? "Information journey"}>
          {block.journeyEyebrow && <p className="apanel__eyebrow">{block.journeyEyebrow}</p>}
          <FlowBoxes steps={block.journeySteps.map((s) => s.text)} />
          {block.journeyNote && <p className="apanel__note">{block.journeyNote}</p>}
        </aside>
        <ul className="alens3">
          {(block.items ?? []).map((it) => (
            <li key={it.title} className="reveal">
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "How we can help": a pale panel with four white cards. */
export function Help({ block }: { block: AudienceBlock }) {
  return (
    <Panel tone="mist" labelledBy="help-h">
      <Head id="help-h" block={block} split />
      <ul className="acards">
        {(block.items ?? []).map((it) => (
          <li key={it.title} className="acard reveal">
            {it.icon && (
              <span className="acard__ico">
                <AudienceIcon name={it.icon} size={38} />
              </span>
            )}
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

/** "What better connection can support": brand teal panel, copy on the left and the list on the right. */
export function Outcomes({ block }: { block: AudienceBlock }) {
  return (
    <Panel tone="brand" labelledBy="out-h">
      <div className="aouts">
        <div className="aouts__copy">
          <Head id="out-h" block={block} light />
          {block.note && <p className="aouts__note">{block.note}</p>}
        </div>
        <ul className="aouts__list">
          {(block.items ?? []).map((it) => (
            <li key={it.title} className="reveal">
              <span className="aouts__arrow" aria-hidden="true">
                ↗
              </span>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

/** Case studies related to the audience, each with a "why this is relevant" note. */
export function RelatedCases({ block, cases }: { block: AudienceBlock; cases: RelatedCase[] }) {
  const shown = cases.filter((c) => c.caseStudy);
  if (shown.length === 0) return null;
  return (
    <section className="asec" aria-labelledby="cases-h">
      <div className="asec__inner">
        <Head
          id="cases-h"
          block={block}
          aside={
            <Button
              cta={{ label: "All case studies", url: "/work", variant: "outline", trackingId: "audience_all_cases" }}
              location="audience_cases"
              arrow
            />
          }
        />
        <ul className={`rcases${shown.length === 1 ? " rcases--single" : ""}`}>
          {shown.map(({ caseStudy: s, relevance, blurb, linkLabel }) => (
            <li key={s!.slug} className="rcase reveal">
              <div className="rcase__art" aria-hidden="true">
                <CaseIllustration kind={s!.illustration ?? "connected-information"} caption="Illustrative systems concept" />
              </div>
              {s!.eyebrow && <p className="rcase__eyebrow">{s!.eyebrow}</p>}
              <h3 className="rcase__title">{s!.title}</h3>
              <p className="rcase__text">{blurb ?? s!.cardText ?? s!.summary}</p>
              {relevance && (
                <div className="rcase__why">
                  <p className="rcase__whyl">Why this is relevant</p>
                  <p>{relevance}</p>
                </div>
              )}
              <Link
                href={`/work/${s!.slug}`}
                className="rcase__go"
                data-track="case-study"
                data-track-id={s!.slug}
                data-track-location="audience_cases"
              >
                {linkLabel ?? "Explore the project"}
                <ArrowRight />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Working together": a pale panel, copy and photo on the left, numbered steps on the right. */
export function Working({ block }: { block: AudienceBlock }) {
  return (
    <Panel tone="mist" labelledBy="work-h">
      <div className="aworking">
        <div>
          <Head id="work-h" block={block} />
          <figure className="aphoto aphoto--wide">
            {block.image && (
              <div className="aphoto__img">
                <SiteImage src={block.image.url} alt={block.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
            )}
            {block.imageCaption && <figcaption>{block.imageCaption}</figcaption>}
          </figure>
        </div>
        <ol className="asteps">
          {(block.items ?? []).map((it, i) => (
            <li key={it.title} className="reveal">
              <span className="asteps__n">{num(i)}</span>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Panel>
  );
}

/** Questions, all open by default; the arrow flips when one is closed. */
export function Faq({ block }: { block: AudienceBlock }) {
  return (
    <section className="asec" aria-labelledby="faq-h">
      <div className="asec__inner">
        <div className="afaq">
          <div className="afaq__intro">
            <Head id="faq-h" block={block} />
            {block.ctaLabel && (
              <Button
                cta={{ label: block.ctaLabel, url: "#conversation", variant: "outline", trackingId: "audience_faq_talk" }}
                location="audience_faq"
                arrow
              />
            )}
          </div>
          <div className="afaq__list">
            {(block.items ?? []).map((it) => (
              <details key={it.title}>
                <summary>
                  <span>{it.title}</span>
                  <svg className="afaq__arrow" width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M11 18V4M5 10l6-6 6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p>{it.text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Closing conversation: a pale panel with the copy and office details on the left and the enquiry form on the right. */
export function Conversation({
  block,
  messageLabel,
  formNote,
  formId,
  location,
  address,
  phone,
  recipientEmail,
}: {
  block: AudienceBlock;
  messageLabel?: string | null;
  formNote?: string | null;
  formId: string;
  location: string;
  address: string;
  phone?: string;
  recipientEmail?: string;
}) {
  return (
    <section id="conversation" className="apw apw--mist apw--last" aria-labelledby="conv-h">
      <div className="apw__inner aconv">
        <div className="aconv__copy">
          <Head id="conv-h" block={block} />
          <div className="aconv__office">
            <p className="aconv__place">{location}</p>
            <p className="aconv__addr">{address}</p>
            {phone && (
              <a className="aconv__phone" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                {phone}
              </a>
            )}
            {block.note && <p className="aconv__note">{block.note}</p>}
          </div>
        </div>
        <div className="aconv__form">
          <EnquiryForm
            formId={formId}
            submitLabel="Send a message"
            footnote={formNote}
            buttonClass="btn--brand"
            messageLabel={messageLabel ?? undefined}
            compact
            recipientEmail={recipientEmail}
          />
        </div>
      </div>
    </section>
  );
}


/** "Product in use": a heading and a gallery of screenshots, one shown whole with a thumbnail for each. */
export function Showcase({ block }: { block: AudienceShowcase }) {
  const shots = (block.items ?? []).flatMap((it) =>
    it.image
      ? [
          {
            src: it.image.url,
            alt: it.image.alternativeText ?? it.title ?? "",
            width: it.image.width ?? 1600,
            height: it.image.height ?? 1000,
            title: it.title,
            caption: it.caption,
          },
        ]
      : [],
  );
  if (shots.length === 0) return null;
  return (
    <section className="asec" aria-labelledby="show-h">
      <div className="asec__inner">
        <Head id="show-h" block={{ eyebrow: block.eyebrow, heading: block.heading, text: block.text }} />
        <ProductGallery shots={shots} />
      </div>
    </section>
  );
}

/** "Ministry of Health, Liberia" gives the name and the country after the last comma (none when the name has no comma). */
function splitCountry(fullName: string): [name: string, country: string | null] {
  const comma = fullName.lastIndexOf(", ");
  return comma < 0 ? [fullName, null] : [fullName.slice(0, comma), fullName.slice(comma + 2)];
}

/** A grid of partner logos: the names come from the CMS, the logos from the site's partner list. Hovering one names it. */
export function PartnerLogos({ block, partners }: { block: AudienceLogos; partners: Partner[] }) {
  const byName = new Map(partners.map((p) => [p.name, p]));
  const chosen = (block.names ?? []).map((n) => byName.get(n.text)).filter((p): p is Partner => !!p?.logo);
  if (chosen.length === 0) return null;
  return (
    <section className="asec" aria-labelledby="logos-h">
      <div className="asec__inner">
        <Head id="logos-h" block={{ eyebrow: block.eyebrow, heading: block.heading, text: null }} />
        <ul className="alogos">
          {chosen.map((p) => {
            // the logo's alt text is the full name with its country ("Ministry of Health, Republic of Kenya")
            const fullName = p.logo!.alternativeText ?? p.name;
            const [name, country] = splitCountry(fullName);
            return (
              <li key={p.name}>
                <SiteImage src={p.logo!.url} alt={fullName} width={p.logo!.width ?? 150} height={p.logo!.height ?? 48} />
                <span className="alogos__cap" aria-hidden="true">
                  <strong>{name}</strong>
                  {country && <span>{country}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
