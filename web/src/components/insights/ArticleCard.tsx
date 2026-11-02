import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import SiteImage from "@/components/ui/SiteImage";
import { articleHref, articleMeta, tagText } from "@/lib/articles";
import type { Article } from "@/types/content";

/** A story card: picture, tag and meta line, title, summary, and a link when the story has a page. */
export function ArticleCard({ article }: { article: Article }) {
  const href = articleHref(article);
  const isNews = article.category === "News" && !article.tagLabel;
  return (
    <article className="inscard">
      <div className="inscard__img">
        {article.image && <SiteImage src={article.image.url} alt={article.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 30vw" />}
      </div>
      <p className="news__meta">
        <span className={`news__tag${isNews ? " news__tag--news" : ""}`}>{tagText(article)}</span>
        <small>{articleMeta(article)}</small>
      </p>
      <h3>{href ? <Link href={href}>{article.title}</Link> : article.title}</h3>
      {article.excerpt && <p className="inscard__text">{article.excerpt}</p>}
      {href && (
        <Link href={href} className="news__more">
          {article.linkLabel ?? "Read more"} <ArrowRight size={12} />
        </Link>
      )}
    </article>
  );
}
