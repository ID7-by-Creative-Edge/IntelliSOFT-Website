import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Button } from "@/components/ui/Button";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { CareersPage } from "@/types/content";

const ICONS = {
  pulse: (
    <>
      <path d="M12 20.5C6 16.5 3 13.2 3 9.5A4.5 4.5 0 0 1 7.5 5c1.8 0 3.5 1 4.5 2.6C13 6 14.7 5 16.5 5A4.5 4.5 0 0 1 21 9.5c0 3.7-3 7-9 11Z" />
      <path d="M6.5 11.5h3l1.5-2.5 2.5 5 1.5-2.5h2.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
    </>
  ),
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
};

function Icon({ name, size = 22 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/** Teal intro: the label, the headline and one button. */
export function CareersHero({ page }: { page: CareersPage }) {
  return (
    <section className="whero whero--aud whero--aud-photo carhero" aria-labelledby="careers-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />
      <div className="whero__inner">
        <div className="carhero__grid">
          <div className="aud__copy">
            {page.eyebrow && <p className="whero__eyebrow">{page.eyebrow}</p>}
            <h1 id="careers-h1" className="whero__title whero__title--aud">
              <WordReveal text={page.heading} />
            </h1>
            {page.intro && <p className="aud__intro">{page.intro}</p>}
            {page.ctaLabel && (
              <div className="aud__ctas">
                <Button
                  cta={{ label: page.ctaLabel, url: page.ctaUrl ?? "#open-roles", variant: "white", trackingId: page.ctaLabel }}
                  location="careers_hero"
                  arrow
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Three reasons.": three short cards on what the work is like. */
export function Why({ page }: { page: CareersPage }) {
  return (
    <section className="car" aria-labelledby="why-h">
      <div className="car__inner reveal">
        {page.whyEyebrow && <p className="car__eyebrow">{page.whyEyebrow}</p>}
        <h2 id="why-h" className="car__title">
          {page.whyHeading}
        </h2>
        {page.whyText && <p className="car__lede">{page.whyText}</p>}
        <ul className="car__cards">
          {(page.whyCards ?? []).map((c) => (
            <li key={c.title} className="car__card">
              <span className="car__cicon">
                <Icon name={c.icon} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Check back soon.": no open roles yet, and a form to register interest. */
export function Roles({ page }: { page: CareersPage }) {
  return (
    <section id="open-roles" className="car car--panel" aria-labelledby="roles-h">
      <div className="car__panel">
        <div className="car__inner car__split car__split--roles reveal">
          <div>
            {page.rolesEyebrow && <p className="car__eyebrow">{page.rolesEyebrow}</p>}
            <h2 id="roles-h" className="car__title">
              {page.rolesHeading}
            </h2>
            {page.rolesText && <p className="car__text">{page.rolesText}</p>}
          </div>
          <div className="car__form">
            <h3>{page.formHeading}</h3>
            {page.formText && <p className="car__formtext">{page.formText}</p>}
            <EnquiryForm
              short
              formId="careers_interest"
              submitLabel={page.formSubmitLabel ?? "Send"}
              footnote={page.formNote}
              buttonClass="btn--brand"
              messageLabel="What would you like to build?"
              compact
            />
          </div>
        </div>
      </div>
    </section>
  );
}
