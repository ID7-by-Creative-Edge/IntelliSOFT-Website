import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Button } from "@/components/ui/Button";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { NewsItem, NewsSection } from "@/types/content";

const Tag = ({ item }: { item: NewsItem }) => (
  <p className="news__meta">
    <span className={`news__tag news__tag--${item.category.toLowerCase()}`}>{item.category}</span>
    {item.meta && <small>{item.meta}</small>}
  </p>
);

/** "News and insights": the latest story large on the left, the next few as a short list on the right. */
export function NewsInsights({ eyebrow, heading, intro, cta, items }: Omit<NewsSection, "__component">) {
  const [lead, ...rest] = items;
  if (!lead) return null;
  return (
    <section className="section news" id="news" aria-labelledby="news-h">
      <header className="news__head">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id="news-h" className="news__title">
            <WordReveal text={heading} />
          </h2>
          {intro && <p className="news__intro">{intro}</p>}
        </div>
        <Button cta={cta} location="news" arrow />
      </header>

      <div className="news__grid">
        <article className="news__lead reveal">
          <Link href={lead.url} className="news__leadimg" tabIndex={-1} aria-hidden="true">
            {lead.image && <SiteImage src={lead.image.url} alt="" fill sizes="(max-width: 900px) 100vw, 56vw" />}
          </Link>
          <Tag item={lead} />
          <h3>
            <Link href={lead.url}>{lead.title}</Link>
          </h3>
          {lead.excerpt && <p>{lead.excerpt}</p>}
          <Link href={lead.url} className="news__more">
            Read the story <ArrowRight size={12} />
          </Link>
        </article>

        <ul className="news__list">
          {rest.map((item) => (
            <li key={item.title} className="reveal">
              <Link href={item.url} className="news__thumb" tabIndex={-1} aria-hidden="true">
                {item.image && <SiteImage src={item.image.url} alt="" fill sizes="264px" />}
              </Link>
              <div>
                <Tag item={item} />
                <h3>
                  <Link href={item.url}>{item.title}</Link>
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
