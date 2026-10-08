import Image from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PointerGlow } from "@/components/ui/PointerGlow";
import { WordReveal } from "@/components/ui/WordReveal";
import type { FeatureBannerSection } from "@/types/content";
import { VideoModal } from "./VideoModal";

export function FeatureBanner({ heading, body, icon, cta, poster, videoUrl }: Omit<FeatureBannerSection, "__component">) {
  return (
    <section className="section section--flush" id="ai" aria-labelledby="ai-h">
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
        <div className="feature__copy">
          <span className="feature__icon">
            <Icon name={icon} size={72} />
          </span>
          <h2 id="ai-h" className="feature__title">
            <WordReveal text={heading} />
          </h2>
          <p className="reveal">{body}</p>
          <Button cta={cta} location="ai_banner" />
        </div>
        <div className="feature__media">
          <Image src={poster.url} alt={poster.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 55vw" />
          {/* "analysis" overlay: a scanning beam and corner brackets, as if the image were being read */}
          <span className="feature__scan" aria-hidden="true" />
          <span className="feature__bracket feature__bracket--tl" aria-hidden="true" />
          <span className="feature__bracket feature__bracket--tr" aria-hidden="true" />
          <span className="feature__bracket feature__bracket--bl" aria-hidden="true" />
          <span className="feature__bracket feature__bracket--br" aria-hidden="true" />
          <VideoModal videoId="ai-in-healthcare" src={videoUrl ?? null} title={heading} />
        </div>
      </div>
    </section>
  );
}
