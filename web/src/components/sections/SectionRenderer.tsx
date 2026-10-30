import type { Section } from "@/types/content";
import { AudienceGrid } from "./AudienceGrid";
import { CaseStudyGrid } from "./CaseStudyGrid";
import { ClosingCtaSection } from "./ClosingCtaSection";
import { FeatureBanner } from "./FeatureBanner";
import { HeroSlider } from "./HeroSlider";
import { LocationsMap } from "./LocationsMap";
import { NewsInsights } from "./NewsInsights";
import { LogoMarquee } from "./LogoMarquee";
import { ProblemCards } from "./ProblemCards";
import { SolutionsCarousel } from "./SolutionsCarousel";
import { RecognitionStrip } from "./RecognitionStrip";
import { StatsRow } from "./StatsRow";
import { TestimonialCarousel } from "./TestimonialCarousel";

/** Maps a Strapi dynamic-zone entry to its component. Unknown components are skipped, so the CMS can't break the page. */
export function SectionRenderer({ section }: { section: Section }) {
  switch (section.__component) {
    case "sections.hero-slider":
      return <HeroSlider slides={section.slides} />;
    case "sections.stats":
      return <StatsRow {...section} />;
    case "sections.locations":
      return <LocationsMap {...section} />;
    case "sections.problem-cards":
      return <ProblemCards {...section} />;
    case "sections.solutions":
      return <SolutionsCarousel {...section} />;
    case "sections.audiences":
      return <AudienceGrid {...section} />;
    case "sections.logo-strip":
      return <LogoMarquee {...section} />;
    case "sections.feature-banner":
      return <FeatureBanner {...section} />;
    case "sections.case-studies":
      return <CaseStudyGrid {...section} />;
    case "sections.testimonials":
      return <TestimonialCarousel {...section} />;
    case "sections.recognition":
      return <RecognitionStrip {...section} />;
    case "sections.news":
      return <NewsInsights {...section} />;
    case "sections.closing-cta":
      return <ClosingCtaSection {...section} />;
    default:
      return null;
  }
}
