import { Button } from "@/components/ui/Button";
import SiteImage from "@/components/ui/SiteImage";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { CaseStudiesPage, CaseStudy } from "@/types/content";

/** The teal intro of /work: big headline, a short intro, and the featured project in a white card. */
export function WorkHero({ page, featured }: { page: CaseStudiesPage; featured?: CaseStudy }) {
  const lines = page.heading.split("\n");
  return (
    <section className="whero" aria-labelledby="work-h1">
      <span className="feature__aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="chero__pattern" aria-hidden="true" />
      <PointerGlow />

      <div className="whero__inner">
        {page.eyebrow && <p className="whero__eyebrow">{page.eyebrow}</p>}
        <div className="whero__head">
          <h1 id="work-h1" className="whero__title">
            {lines.map((line, i) => (
              <span key={i} className="whero__line">
                <WordReveal text={line} />
              </span>
            ))}
          </h1>
          <p className="whero__intro">{page.intro}</p>
        </div>

        {featured && (
          <article className="featured">
            <figure className="featured__media">
              <div className="featured__img">
                {featured.cover && (
                  <SiteImage
                    src={featured.cover.url}
                    alt={featured.cover.alternativeText ?? ""}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 45vw"
                  />
                )}
              </div>
              {featured.coverCaption && <figcaption>{featured.coverCaption}</figcaption>}
            </figure>
            <div className="featured__body">
              <p className="eyebrow">
                Featured project{featured.country ? ` · ${featured.country}` : ""}
              </p>
              <h2 className="featured__title">{featured.title}</h2>
              <p className="featured__text">{featured.summary}</p>
              <Button
                cta={{ label: featured.ctaLabel, url: `/work/${featured.slug}`, variant: "primary", trackingId: `featured_${featured.slug}` }}
                location="work_featured"
                arrow
              />
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
