import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";

export function ContactHero({ heading, intro }: { heading: string; intro: string }) {
  return (
    <section className="chero" aria-labelledby="contact-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {/* the contour-line pattern from the design (public/patterns/contact-hero.png), drifting very slowly */}
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />
      <div className="chero__inner">
        <h1 id="contact-h1" className="chero__title">
          <WordReveal text={heading} />
        </h1>
        <p className="chero__lede">{intro}</p>
      </div>
    </section>
  );
}
