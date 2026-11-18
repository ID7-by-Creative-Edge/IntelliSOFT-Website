import SiteImage from "@/components/ui/SiteImage";
import { ArrowUpRight } from "@/components/ui/ArrowUpRight";
import { youtubeId, youtubeThumbnail } from "@/lib/youtube";
import { getYoutubeDetails } from "@/lib/youtube-details";
import type { CaseStudy } from "@/types/content";
import { CaseVideo } from "./CaseVideo";

/**
 * "Watch and read" under a project's story: the embedded YouTube video (with its thumbnail, and YouTube's own title and
 * description beside it) and links to other videos and articles. Hidden when a project has neither.
 */
export async function CaseMedia({ study }: { study: CaseStudy }) {
  const id = youtubeId(study.videoUrl);
  const links = study.articleLinks ?? [];
  if (!id && links.length === 0) return null;
  const video = id ? await getYoutubeDetails(id) : null;
  const heading = video?.title ?? study.videoTitle ?? `${study.title}: video`;
  const sideBySide = !!id && (!!video?.description || links.length > 0);

  return (
    <section className="casemedia reveal" aria-labelledby="casemedia-h">
      <h2 id="casemedia-h" className="casemedia__title">
        {id && links.length ? "Watch and read" : id ? "Watch" : "Read more"}
      </h2>
      <div className={`casemedia__grid${sideBySide ? " casemedia__grid--both" : ""}`}>
        {id && video && <CaseVideo id={id} title={study.videoTitle ?? heading} slug={study.slug} poster={video.thumbnail} />}
        {(video?.description || links.length > 0) && (
          <div className="casemedia__side">
            {video?.description && (
              <div className="casedesc">
                <h3>{heading}</h3>
                <p>{video.description}</p>
              </div>
            )}
            {links.length > 0 && (
              <ul className="casearticles">
                {links.map((l) => {
                  const linkedVideo = youtubeId(l.url);
                  return (
                    <li key={l.url}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" data-track="case_article" data-track-id={l.url}>
                        {linkedVideo && (
                          <span className="casearticles__thumb">
                            <SiteImage src={youtubeThumbnail(linkedVideo)} alt="" fill sizes="120px" />
                          </span>
                        )}
                        <span className="casearticles__text">
                          <strong>{l.title}</strong>
                          {l.source && <small>{l.source}</small>}
                        </span>
                        <ArrowUpRight size={14} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
