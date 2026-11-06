import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { youtubeId } from "@/lib/youtube";
import type { CaseStudy } from "@/types/content";
import { CaseVideo } from "./CaseVideo";

/** "Watch and read" under a project's story: an embedded YouTube video and links to long-form articles. Hidden when a project has neither. */
export function CaseMedia({ study }: { study: CaseStudy }) {
  const id = youtubeId(study.videoUrl);
  const links = study.articleLinks ?? [];
  if (!id && links.length === 0) return null;
  return (
    <section className="casemedia reveal" aria-labelledby="casemedia-h">
      <h2 id="casemedia-h" className="casemedia__title">
        {id && links.length ? "Watch and read" : id ? "Watch" : "Read more"}
      </h2>
      <div className={`casemedia__grid${id && links.length ? " casemedia__grid--both" : ""}`}>
        {id && <CaseVideo id={id} title={study.videoTitle ?? `${study.title}: video`} slug={study.slug} />}
        {links.length > 0 && (
          <ul className="casearticles">
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" data-track="case_article" data-track-id={l.url}>
                  <span>
                    <strong>{l.title}</strong>
                    {l.source && <small>{l.source}</small>}
                  </span>
                  <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
