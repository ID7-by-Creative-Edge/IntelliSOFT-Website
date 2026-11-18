"use client";

import { useState } from "react";
import SiteImage from "@/components/ui/SiteImage";
import { track } from "@/lib/analytics/track";

/**
 * A YouTube video embedded in the page. The visitor's browser asks YouTube for nothing until they press play (the
 * thumbnail is fetched and resized by our own server, and the player uses the privacy-enhanced youtube-nocookie.com domain).
 */
export function CaseVideo({ id, title, slug, poster }: { id: string; title: string; slug: string; poster: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="casevideo">
      {playing ? (
        <iframe
          className="casevideo__frame"
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          className="casevideo__play"
          aria-label={`Play video: ${title}`}
          onClick={() => {
            track("video_start", { video_id: `case_${slug}` });
            setPlaying(true);
          }}
        >
          <SiteImage src={poster} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" className="casevideo__poster" />
          <span className="play" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M7 4.500v15l13-7.500z" fill="currentColor" />
            </svg>
          </span>
          <span className="casevideo__title">{title}</span>
        </button>
      )}
    </div>
  );
}
