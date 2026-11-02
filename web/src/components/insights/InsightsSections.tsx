import Link from "next/link";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import { articleHref, articleMeta, tagText } from "@/lib/articles";
import type { Article, InsightsPage } from "@/types/content";

/** Pale intro: the label, the headline and one line. */
export function InsightsHero({ page }: { page: InsightsPage }) {
  return (
    <section className="solhero inshero" aria-labelledby="ins-h1">
      <div className="solhero__grid">
        <div className="solhero__copy">
          {page.eyebrow && <p className="eyebrow">{page.eyebrow}</p>}
          <h1 id="ins-h1" className="solhero__title">
            <WordReveal text={page.heading} />
          </h1>
          {page.intro && <p className="solhero__intro">{page.intro}</p>}
        </div>
      </div>
    </section>
  );
}

function Meta({ article }: { article: Article }) {
  const isNews = article.category === "News" && !article.tagLabel;
  return (
    <p className="news__meta">
      <span className={`news__tag${isNews ? " news__tag--news" : ""}`}>{tagText(article)}</span>
      <small>{articleMeta(article)}</small>
    </p>
  );
}

function Title({ article }: { article: Article }) {
  const href = articleHref(article);
  return href ? <Link href={href}>{article.title}</Link> : <>{article.title}</>;
}

/** The big story on the left and the "Latest" list on the right. */
export function Featured({ lead, latest, latestLabel }: { lead: Article; latest: Article[]; latestLabel?: string | null }) {
  const leadHref = articleHref(lead);
  return (
    <section className="aisec" aria-label="Featured stories">
      <div className="aisec__inner insfeat">
        <article className="insfeat__lead">
          <div className="insfeat__img">
            {lead.image && <SiteImage src={lead.image.url} alt={lead.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 56vw" priority />}
          </div>
          <Meta article={lead} />
          <h2>
            <Title article={lead} />
          </h2>
          {lead.excerpt && <p>{lead.excerpt}</p>}
          {leadHref && (
            <Link href={leadHref} className="news__more">
              {lead.linkLabel ?? "Read the story"}
            </Link>
          )}
        </article>
        {latest.length > 0 && (
          <div className="insfeat__side">
            {latestLabel && <p className="eyebrow">{latestLabel}</p>}
            <ul className="insfeat__list">
              {latest.map((a) => (
                <li key={a.slug}>
                  <div className="insfeat__thumb">{a.image && <SiteImage src={a.image.url} alt={a.image.alternativeText ?? ""} fill sizes="96px" />}</div>
                  <div>
                    <Meta article={a} />
                    <h3>
                      <Title article={a} />
                    </h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** Strategy and standards documents: a card each, with a download arrow once the file is supplied. */
export function Publications({ page }: { page: InsightsPage }) {
  const items = page.publications ?? [];
  if (items.length === 0) return null;
  return (
    <section className="aisec" aria-labelledby="ins-pub-h">
      <div className="aisec__inner">
        {page.publicationsEyebrow && (
          <p id="ins-pub-h" className="eyebrow">
            {page.publicationsEyebrow}
          </p>
        )}
        {page.publicationsText && <p className="solpage__lede inspub__lede">{page.publicationsText}</p>}
        <ul className="inspub">
          {items.map((p) => {
            const body = (
              <>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  {p.fileType && <small>{p.fileType}</small>}
                </div>
                {p.url && (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M9 2v10M4.5 8 9 12.5 13.5 8M3 15h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </>
            );
            return (
              <li key={p.title}>
                {p.url ? (
                  <a href={p.url} className="inspub__card" download>
                    {body}
                  </a>
                ) : (
                  <div className="inspub__card">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
