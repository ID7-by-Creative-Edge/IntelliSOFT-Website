import { Fragment } from "react";
import Image from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { FeatureBannerSection, FeatureSlide } from "@/types/content";
import { FeatureSlides } from "./FeatureSlides";
import { VideoModal } from "./VideoModal";

function Slide({ heading, body, icon, cta, poster, videoUrl }: FeatureSlide, index: number, Title: "h2" | "h3") {
  return (
    <Fragment key={index}>
      <div className="feature__copy">
        <span className="feature__icon">
          <Icon name={icon} size={72} />
        </span>
        <Title className="feature__title">
          <WordReveal text={heading} />
        </Title>
        <p>{body}</p>
        <Button cta={cta} location={index === 0 ? "ai_banner" : `ai_banner_${index + 1}`} />
      </div>
      <div className="feature__media">
        <Image src={poster.url} alt={poster.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 55vw" />
        {/* "analysis" overlay: a scanning beam and corner brackets, as if the image were being read */}
        <span className="feature__scan" aria-hidden="true" />
        <span className="feature__bracket feature__bracket--tl" aria-hidden="true" />
        <span className="feature__bracket feature__bracket--tr" aria-hidden="true" />
        <span className="feature__bracket feature__bracket--bl" aria-hidden="true" />
        <span className="feature__bracket feature__bracket--br" aria-hidden="true" />
        {videoUrl && <VideoModal videoId={`feature-${index + 1}`} src={videoUrl} title={heading} />}
      </div>
    </Fragment>
  );
}

/**
 * The home page "Our Work" section: a heading and intro, the slider of projects we want to lead with (the AI in
 * healthcare story first), and a button to all work. Without a `sectionHeading` it is just the slider.
 */
export function FeatureBanner({ moreSlides, sectionHeading, sectionIntro, sectionCta, ...first }: Omit<FeatureBannerSection, "__component">) {
  const slides = [first, ...(moreSlides ?? [])];
  const Title = sectionHeading ? "h3" : "h2";
  return (
    <section
      className={`section${sectionHeading ? "" : " section--flush"}`}
      id={sectionHeading ? "work" : "ai"}
      aria-labelledby={sectionHeading ? "work-h" : undefined}
      aria-label={sectionHeading ? undefined : first.heading}
    >
      {sectionHeading && (
        <>
          <h2 id="work-h" className="h2">
            <WordReveal text={sectionHeading} />
          </h2>
          {sectionIntro && <p className="lede lede--narrow">{sectionIntro}</p>}
        </>
      )}
      <div className="feature">
        {/* calm backdrop: slow soft glows, plus a dot grid revealed by a cursor spotlight (see .feature in globals.css) */}
        <span className="feature__aurora" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <PointerGlow />
        <span className="feature__ring feature__ring--a" aria-hidden="true" />
        <span className="feature__ring feature__ring--b" aria-hidden="true" />
        <FeatureSlides slides={slides.map((s, i) => Slide(s, i, Title))} labels={slides.map((s) => s.heading)} />
      </div>
      {sectionCta && (
        <div className="center">
          <Button cta={sectionCta} location="work" />
        </div>
      )}
    </section>
  );
}
