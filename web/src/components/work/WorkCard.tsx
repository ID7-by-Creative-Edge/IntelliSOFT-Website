import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import SiteImage from "@/components/ui/SiteImage";
import type { CaseStudy } from "@/types/content";

/** Small flags for the countries we show one for; anything else (regions, several countries) gets a globe. */
function Flag({ code }: { code?: string | null }) {
  const common = { width: 22, height: 15, viewBox: "0 0 22 15", "aria-hidden": true as const, className: "wcard__flag" };
  if (code === "KE") {
    return (
      <svg {...common}>
        <rect width="22" height="15" fill="#fff" />
        <rect width="22" height="4" fill="#000" />
        <rect y="5.5" width="22" height="4" fill="#bb0000" />
        <rect y="11" width="22" height="4" fill="#006600" />
        <ellipse cx="11" cy="7.5" rx="2.2" ry="4.6" fill="#bb0000" stroke="#fff" strokeWidth=".6" />
      </svg>
    );
  }
  if (code === "BW") {
    return (
      <svg {...common}>
        <rect width="22" height="15" fill="#75aadb" />
        <rect y="5" width="22" height="5" fill="#fff" />
        <rect y="6" width="22" height="3" fill="#000" />
      </svg>
    );
  }
  if (code === "SS") {
    return (
      <svg {...common}>
        <rect width="22" height="15" fill="#fff" />
        <rect width="22" height="4" fill="#000" />
        <rect y="5.5" width="22" height="4" fill="#da121a" />
        <rect y="11" width="22" height="4" fill="#078930" />
        <path d="M0 0 11 7.5 0 15Z" fill="#0f47af" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="wcard__globe">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
    </svg>
  );
}

/**
 * One project on /work: a picture (or a grey block that says a photo is needed), where it happened, the title,
 * a short text and a link. Projects with a full story open it; the others link to "ask for the project brief".
 */
export function WorkCard({ study }: { study: CaseStudy }) {
  const hasStory = !!study.story?.length;
  const href = hasStory ? `/work/${study.slug}` : "/contact";
  const photo = study.cover;
  return (
    <li className="wcard">
      <Link
        href={href}
        className="wcard__link"
        aria-label={hasStory ? `${study.title}: read more` : `${study.title}: ask for the project brief`}
        data-track="case-study"
        data-track-id={study.slug}
        data-track-location="work_list"
      >
        <div className={`wcard__art${photo ? " has-photo" : ""}`}>
          {photo ? (
            <SiteImage src={photo.url} alt={photo.alternativeText ?? study.title} fill sizes="(max-width: 700px) 100vw, 30vw" />
          ) : (
            <>
              <p className="wcard__need">
                <span aria-hidden="true" />
                Real photo needed
              </p>
              <p className="wcard__note">{study.photoNote ?? `Real photo or product screenshot: ${study.title}.`}</p>
            </>
          )}
        </div>
        {study.region && (
          <p className="wcard__where">
            <Flag code={study.regionCode} />
            {study.region}
          </p>
        )}
        <h3 className="wcard__title">{study.title}</h3>
        <p className="wcard__text">{study.cardText ?? study.summary}</p>
        <span className="wcard__go">
          {hasStory ? "Read more" : "Ask for the project brief"}
          <ArrowRight />
        </span>
      </Link>
    </li>
  );
}
