"use client";

import { useState } from "react";
import { track } from "@/lib/analytics/track";

/**
 * A YouTube video embedded in the page. Nothing is requested from YouTube until the visitor presses play
 * (privacy-enhanced youtube-nocookie.com domain), so the page stays light.
 */
export function CaseVideo({ id, title, slug }: { id: string; title: string; slug: string }) {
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
