import { emails } from "@/lib/emails";
import type { ContactPage } from "@/types/content";

/** "Submit an RFP": what to include, and the email address to send it to. */
export function ContactRfp({ page }: { page: ContactPage }) {
  if (!page.rfpHeading) return null;
  return (
    <section className="crfp reveal" aria-labelledby="rfp-h">
      <div className="crfp__main">
        {page.rfpBadge && <span className="crfp__badge">{page.rfpBadge}</span>}
        <h2 id="rfp-h" className="crfp__title">
          {page.rfpHeading}
        </h2>
        {page.rfpIntro && <p className="crfp__intro">{page.rfpIntro}</p>}
        <ul className="crfp__list" data-stagger>
          {(page.rfpItems ?? []).map((it) => (
            <li key={it.text}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="m3 8.5 3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {it.text}
            </li>
          ))}
        </ul>
        {page.rfpNote && <p className="crfp__note">{page.rfpNote}</p>}
      </div>
      {page.rfpEmail && (
        <div className="crfp__card">
          <h3>{page.rfpEmailHeading}</h3>
          <p>{page.rfpEmailText}</p>
          {emails(page.rfpEmail).map((a) => (
            <a key={a} className="crfp__mail" href={`mailto:${a}`}>
              {a}
            </a>
          ))}
          {page.rfpEmailFoot && <p>{page.rfpEmailFoot}</p>}
        </div>
      )}
    </section>
  );
}
