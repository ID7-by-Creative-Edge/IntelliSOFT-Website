import { ArticleCard } from "./ArticleCard";
import { ShareButton } from "./ShareButton";
import { Button } from "@/components/ui/Button";
import SiteImage from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import { headingId, initials, linkParts, tagText } from "@/lib/articles";
import type { Article, ArticleBlock } from "@/types/content";

const readTime = (a: Article) =>
  [a.readMinutes ? `${a.readMinutes} min read` : null, a.updated ? `Updated ${a.updated}` : null].filter(Boolean).join(" · ");

/** Tags, headline and byline in the pale panel every page opens with. The breadcrumb row follows it. */
export function ArticleHeader({ article }: { article: Article }) {
  const isNews = article.category === "News" && !article.tagLabel;
  const time = readTime(article);
  const byline = article.author ?? "IntelliSOFT"; // every article carries a byline, so they all look alike
  return (
    <header className="solhero arthead">
      <div className="arthead__inner">
        <p className="news__meta arthead__tags">
          <span className={`news__tag${isNews ? " news__tag--news" : ""}`}>{tagText(article)}</span>
          {article.topic && <span className="news__tag">{article.topic}</span>}
          {time && <small>{time}</small>}
        </p>
        <h1 className="arthead__title">
          <WordReveal text={article.title} />
        </h1>
        <div className="arthead__by">
          <span className="artavatar" aria-hidden="true">
            {initials(byline)}
          </span>
          <p>
            <strong>{byline}</strong>
            <span>{[article.author ? "IntelliSOFT" : null, article.dateLabel].filter(Boolean).join(" · ")}</span>
          </p>
          <ShareButton title={article.title} />
        </div>
      </div>
    </header>
  );
}

/** The picture under the headline, with its caption. */
export function ArticleHero({ article }: { article: Article }) {
  return (
    <figure className="arthero">
      <div className="arthero__img">
        {article.image && <SiteImage src={article.image.url} alt={article.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 80vw" priority />}
      </div>
      {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
    </figure>
  );
}

/** Plain text in which any web address is a link that opens in a new tab. */
function LinkedText({ text }: { text: string }) {
  return (
    <>
      {linkParts(text).map((part, i) =>
        part.href ? (
          <a key={i} href={part.href} className="artlink" target="_blank" rel="noopener noreferrer">
            {part.text}
          </a>
        ) : (
          part.text
        ),
      )}
    </>
  );
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "heading":
      return block.text ? (
        <h2 id={headingId(block.text)} className="artbody__h">
          {block.text}
        </h2>
      ) : null;
    case "subheading":
      return block.text ? <h2 className="artbody__h">{block.text}</h2> : null;
    case "text":
      return (
        <>
          {(block.text ?? "")
            .split(/\n\s*\n/)
            .filter(Boolean)
            .map((para) => (
              <p key={para.slice(0, 40)}>
                <LinkedText text={para} />
              </p>
            ))}
        </>
      );
    case "list":
      return (
        <ul className="artlist">
          {(block.text ?? "")
            .split("\n")
            .filter(Boolean)
            .map((item) => (
              <li key={item.slice(0, 40)}>
                <LinkedText text={item} />
              </li>
            ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="artquote">
          <p>{`“${block.text ?? ""}”`}</p>
          {block.caption && <footer>{block.caption}</footer>}
        </blockquote>
      );
    case "stat":
      return (
        <p className="artstat">
          <strong>{block.value}</strong>
          <span>{block.text}</span>
        </p>
      );
    case "image":
      return (
        <figure className="artfig">
          <div className="artfig__img">
            {block.image && <SiteImage src={block.image.url} alt={block.image.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 60vw" />}
          </div>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "cta":
      return block.cta ? (
        <p className="artcta">
          <Button cta={block.cta} location="article_body" arrow />
        </p>
      ) : null;
  }
}

/** The article text, then its tags and the author card. */
export function ArticleBody({ article }: { article: Article }) {
  return (
    <div className="artbody__main">
      {(article.body ?? []).map((b, i) => (
        <Block key={i} block={b} />
      ))}
      {!!article.tags?.length && (
        <ul className="arttags" aria-label="Tags">
          <li className="arttags__label">Tags</li>
          {article.tags.map((t) => (
            <li key={t.text}>
              <span className="news__tag">{t.text}</span>
            </li>
          ))}
        </ul>
      )}
      {article.author && (
        <aside className="artauthor">
          <span className="artavatar artavatar--lg" aria-hidden="true">
            {initials(article.author)}
          </span>
          <p>
            <small>Article written by</small>
            <strong>{article.author}</strong>
          </p>
        </aside>
      )}
    </div>
  );
}

/** Three more stories to read. */
export function KeepReading({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  return (
    <section className="aisec aisec--soft" aria-labelledby="keep-h">
      <div className="aisec__inner">
        <h2 id="keep-h" className="aisec__title">
          Keep reading
        </h2>
        <ul className="insgrid">
          {articles.map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
