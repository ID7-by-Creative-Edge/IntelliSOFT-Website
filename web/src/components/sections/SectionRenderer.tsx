import type { Section } from "@/types/content";
import { AudienceGrid } from "./AudienceGrid";
import { CaseStudyGrid } from "./CaseStudyGrid";
import { FeatureBanner } from "./FeatureBanner";
import { HeroSlider } from "./HeroSlider";
import { LeadForm } from "./LeadForm";
import { LocationsMap } from "./LocationsMap";
import { LogoMarquee } from "./LogoMarquee";
import { ProblemCards } from "./ProblemCards";
import { SolutionsCarousel } from "./SolutionsCarousel";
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
    case "sections.lead-form":
      return <LeadForm {...section} />;
    default:
      return null;
  }
}
