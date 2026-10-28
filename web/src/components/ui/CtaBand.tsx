import { Button } from "@/components/ui/Button";
import type { Cta } from "@/types/content";

/**
 * The closing call to action used on every page: a soft warm panel with a coral-dot label, a big question, a line of
 * text and the button (or two) on the right. One component, so every page ends the same way.
 */
export function CtaBand({
  eyebrow,
  heading,
  text,
  cta,
  secondary,
  location,
  id = "cta-h",
}: {
  eyebrow?: string | null;
  heading: string;
  text?: string | null;
  cta: Cta;
  secondary?: Cta | null;
  location: string;
  id?: string;
}) {
  return (
    <section className="ctab" aria-labelledby={id}>
      <div className="ctab__inner">
        <div className="ctab__copy">
          {eyebrow && <p className="ctab__eyebrow">{eyebrow}</p>}
          <h2 id={id} className="ctab__title">
            {heading}
          </h2>
          {text && <p className="ctab__text">{text}</p>}
        </div>
        <div className="ctab__buttons">
          <Button cta={cta} location={location} arrow />
          {secondary && <Button cta={secondary} location={location} arrow />}
        </div>
      </div>
    </section>
  );
}
