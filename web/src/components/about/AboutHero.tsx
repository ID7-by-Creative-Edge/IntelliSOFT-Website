import { Button } from "@/components/ui/Button";
import { PointerGlow } from "@/components/ui/PointerGlow";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { AboutPage } from "@/types/content";

/** Teal intro of /about: the headline, a short intro with one button, and a photo. (Same look as the "Who we work with" intros.) */
export function AboutHero({ page }: { page: AboutPage }) {
  const lines = page.heroHeading.split("\n");
  return (
    <section className="whero whero--aud whero--aud-photo" aria-labelledby="about-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />

      <div className="whero__inner">
        <div className="aud__split">
          <div className="aud__copy">
            {page.heroEyebrow && <p className="whero__eyebrow">{page.heroEyebrow}</p>}
            <h1 id="about-h1" className="whero__title whero__title--aud">
              {lines.map((line, i) => (
                <span key={i} className="whero__line">
                  <WordReveal text={line} />
                </span>
              ))}
            </h1>
            <p className="aud__intro">{page.heroIntro}</p>
            {page.heroCtaLabel && (
              <div className="aud__ctas">
                <Button
                  cta={{ label: page.heroCtaLabel, url: page.heroCtaUrl ?? "#team", variant: "white", trackingId: page.heroCtaLabel }}
                  location="about_hero"
                  arrow
                />
              </div>
            )}
          </div>
          {page.heroImage && (
            <div className="aud__media">
              <figure className="aphoto">
                <div className="aphoto__img">
                  <SiteImage
                    src={page.heroImage.url}
                    alt={page.heroImage.alternativeText ?? ""}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 48vw"
                  />
                </div>
                {/* {page.heroCaption && <figcaption>{page.heroCaption}</figcaption>} */}
              </figure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
