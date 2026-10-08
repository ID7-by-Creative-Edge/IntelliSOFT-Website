import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WordReveal } from "@/components/ui/WordReveal";
import type { LeadFormSection } from "@/types/content";

/** Homepage enquiry section: heading + intro, then the shared form. */
export function LeadForm({ heading, intro, submitLabel, footnote }: Omit<LeadFormSection, "__component">) {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h" className="h2 contact__title">
        <WordReveal text={heading} />
      </h2>
      <p className="lede">{intro}</p>
      <EnquiryForm formId="home_contact" submitLabel={submitLabel} footnote={footnote} />
    </section>
  );
}
