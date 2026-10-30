import Image from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { FeatureBannerSection, FeatureSlide } from "@/types/content";
import { FeatureSlides } from "./FeatureSlides";
import { VideoModal } from "./VideoModal";

function Slide({ heading, body, icon, cta, poster, videoUrl }: FeatureSlide, index: number) {
  return (
    <>
      <div className="feature__copy">
        <span className="feature__icon">
          <Icon name={icon} size={72} />
        </span>
        <h2 className="feature__title">
          <WordReveal text={heading} />
        </h2>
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
    </>
  );
}

/** The home page feature banner: the AI in healthcare story first, then the other projects we want to lead with. */
export function FeatureBanner({ moreSlides, ...first }: Omit<FeatureBannerSection, "__component">) {
  const slides = [first, ...(moreSlides ?? [])];
  return (
    <section className="section section--flush" id="ai" aria-label={first.heading}>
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
        <FeatureSlides slides={slides.map(Slide)} labels={slides.map((s) => s.heading)} />
      </div>
    </section>
  );
}
