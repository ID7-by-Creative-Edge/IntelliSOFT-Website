import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/ui/WordReveal";
import type { Cta } from "@/types/content";

/** "Working on a digital health project?": the closing call to action shared by the work pages. */
export function ClosingCta({
  eyebrow,
  heading,
  text,
  cta,
  location,
}: {
  eyebrow?: string | null;
  heading: string;
  text?: string | null;
  cta: Cta;
  location: string;
}) {
  return (
    <section className="section ccta" aria-labelledby="ccta-h">
      <div className="ccta__copy">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id="ccta-h" className="ccta__title">
          <WordReveal text={heading} />
        </h2>
        {text && <p className="ccta__text">{text}</p>}
      </div>
      <Button cta={cta} location={location} arrow />
    </section>
  );
}
