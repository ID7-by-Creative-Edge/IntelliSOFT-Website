import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { Button } from "@/components/ui/Button";
import SiteImage from "@/components/ui/SiteImage";
import type { SolutionLayer } from "@/types/content";
import { SolutionIcon } from "./SolutionIcon";

/** The featured-work card: a photo, or (when there is no photo) a dark "conceptual flow" card. */
function Featured({ layer }: { layer: SolutionLayer }) {
  const steps = layer.flowSteps ?? [];
  const middle = Math.floor(steps.length / 2);
  return (
    <aside className="solfeat" aria-label="Featured work">
      {layer.featuredImage ? (
        <div className="solfeat__img">
          <SiteImage src={layer.featuredImage.url} alt={layer.featuredImage.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 26vw" />
        </div>
      ) : (
        <div className="solfeat__flow">
          <SolutionIcon name={layer.icon} size={30} />
          <ol>
            {steps.map((s, i) => (
              <li key={s.text} className={i === middle ? "is-on" : undefined}>
                {s.text}
              </li>
            ))}
          </ol>
          {layer.flowCaption && <p>{layer.flowCaption}</p>}
        </div>
      )}
      <p className="solfeat__eyebrow">Featured work</p>
      <h4 className="solfeat__title">
        {layer.featuredTitle.split("\n").map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h4>
      {layer.featuredCategory && <p className="solfeat__cat">{layer.featuredCategory}</p>}
      {layer.featuredCaption && <p className="solfeat__cap">{layer.featuredCaption}</p>}
      {layer.featuredUrl && (
        <Link
          href={layer.featuredUrl}
          className="solfeat__link"
          data-track="solutions_work"
          data-track-id={layer.slug}
          data-track-location="solutions_layer"
        >
          <span>{layer.featuredLabel ?? "Explore this work"}</span>
          <ArrowRight size={16} />
        </Link>
      )}
    </aside>
  );
}

/** One of the five layers: its name on the left, what we do in the middle and a piece of featured work on the right. */
export function LayerSection({ layer, index, total, label }: { layer: SolutionLayer; index: number; total: number; label: string }) {
  const n = String(index + 1).padStart(2, "0");
  return (
    <section id={layer.slug} className={`sollayer${index % 2 === 1 ? " sollayer--mist" : ""}`} aria-labelledby={`${layer.slug}-h`}>
      <div className="sollayer__inner reveal">
        <div className="sollayer__id">
          <p className="sollayer__n">
            {n} / {label || `${total} layers`}
          </p>
          <span className="sollayer__icon">
            <SolutionIcon name={layer.icon} size={30} />
          </span>
          <p className="sollayer__name">{layer.name}</p>
        </div>

        <div className="sollayer__body">
          <h2 id={`${layer.slug}-h`} className="sollayer__title">
            {layer.heading}
          </h2>
          <p className="sollayer__intro">{layer.intro}</p>

          <h3 className="sollayer__label">What we do</h3>
          <ul className="sollayer__list">
            {layer.whatWeDo.map((w) => (
              <li key={w.text}>
                {w.url ? (
                  <Link href={w.url} data-track="solutions_item" data-track-id={w.url} data-track-location="solutions_layer">
                    <ArrowUpRight size={11} />
                    {w.text}
                  </Link>
                ) : (
                  <>
                    <ArrowUpRight size={11} />
                    {w.text}
                  </>
                )}
              </li>
            ))}
          </ul>

          {layer.learnMoreUrl && (
            <Button
              cta={{ label: "Learn More", url: layer.learnMoreUrl, variant: "primary", trackingId: `solutions_${layer.slug}_learn` }}
              location="solutions_layer"
            />
          )}
        </div>

        <Featured layer={layer} />
      </div>
    </section>
  );
}
