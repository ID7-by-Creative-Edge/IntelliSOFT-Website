import type { ContactDetail } from "@/types/content";

/** Questions as a list of cards; all start closed and the icon flips from + to − when one opens. */
export function ContactFaq({ heading, faqs }: { heading?: string | null; faqs: ContactDetail[] }) {
  if (!faqs.length) return null;
  return (
    <section className="cfaq reveal" aria-labelledby="cfaq-h">
      <h2 id="cfaq-h" className="cfaq__title">
        {heading ?? "Frequently asked questions"}
      </h2>
      <div className="cfaq__list" data-stagger>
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
    </section>
  );
}
