import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { Icon } from "@/components/ui/Icon";
import { audiencePageLive } from "@/lib/features";
import { WordReveal } from "@/components/ui/WordReveal";
import { PillCollage } from "@/components/ui/PillCollage";
import type { AudiencesSection } from "@/types/content";

/** Used when a card has no link set in the CMS yet, so the four cards always open their page. */
const DEFAULT_PAGES: Record<string, string> = {
  "Ministries of Health and Public Agencies": "/who-we-work-with/ministries-of-health",
  "Development Partners and Programme Teams": "/who-we-work-with/development-partners",
  "Hospitals and Healthcare Providers": "/who-we-work-with/hospitals-and-healthcare-providers",
  "Researchers and Global Health Institutions": "/who-we-work-with/researchers-and-global-health-institutions",
};

/** The card shown in the accent colour (brand trial: the one page that is live). */
const FEATURED = "/who-we-work-with/development-partners";

export function AudienceGrid({ heading, items, collage }: Omit<AudiencesSection, "__component">) {
  return (
    <div className="pattern-wrap">
      <span className="pattern-ring pattern-ring--left" aria-hidden="true" />
      <span className="pattern-ring pattern-ring--right" aria-hidden="true" />
      <section id="audiences" className="section" aria-labelledby="audience-h">
      <h2 id="audience-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <div className="audience">
        <ul className="audience__cards">
          {items.map((card) => {
            // the pages are hidden until they are approved (see lib/features.ts): no link, so the card is plain text
            const target = card.url ?? DEFAULT_PAGES[card.title];
            const it = { ...card, url: target && audiencePageLive(target.split("/").pop() ?? "") ? target : null };
            return (
            <li key={it.title} className={`audience__card reveal${it.url === FEATURED ? " audience__card--feature" : ""}`}>
              <span className="audience__icon">
                <Icon name={it.icon} />
              </span>
              <h3>
                {it.url ? (
                  <Link href={it.url} className="audience__link" data-track="audience" data-track-id={it.url} data-track-location="home_audiences">
                    {it.title}
                  </Link>
                ) : (
                  it.title
                )}
              </h3>
              <p>{it.description}</p>
              {it.url && (
                <span className="audience__go" aria-hidden="true">
                  <ArrowUpRight size={16} />
                  <ArrowUpRight size={16} />
                </span>
              )}
            </li>
            );
          })}
        </ul>
        <PillCollage image={collage} />
      </div>
      </section>
    </div>
  );
}
