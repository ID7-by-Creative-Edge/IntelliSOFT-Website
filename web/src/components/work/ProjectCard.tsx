import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import type { CaseStudy } from "@/types/content";
import { CaseIllustration } from "./CaseIllustration";

/** One project in a grid. The whole card is the link. */
export function ProjectCard({ study, location }: { study: CaseStudy; location: string }) {
  return (
    <li className="pcard">
      <Link
        href={`/work/${study.slug}`}
        className="pcard__link"
        aria-label={`${study.title}: explore the project`}
        data-track="case-study"
        data-track-id={study.slug}
        data-track-location={location}
      >
        <div className="pcard__art" aria-hidden="true">
          <CaseIllustration kind={study.illustration ?? "connected-information"} />
        </div>
        {study.eyebrow && <p className="pcard__eyebrow">{study.eyebrow}</p>}
        <h3 className="pcard__title">{study.title}</h3>
        <p className="pcard__text">{study.cardText ?? study.summary}</p>
        <span className="pcard__go">
          Explore the project
          <ArrowRight />
        </span>
      </Link>
    </li>
  );
}
