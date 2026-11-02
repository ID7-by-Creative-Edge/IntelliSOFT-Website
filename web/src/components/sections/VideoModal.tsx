"use client";

import { useEffect, useRef, useState } from "react";
import { Roll } from "@/components/ui/Roll";
import { track } from "@/lib/analytics/track";
import { lockScroll } from "@/lib/scroll";

const YOUTUBE = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;
const YOUTUBE_ORIGIN = "https://www.youtube-nocookie.com";

/** The 11-character id of a YouTube link (watch, share, embed or shorts URL), or null for anything else. */
export function youtubeId(url: string | null | undefined) {
  return url?.match(YOUTUBE)?.[1] ?? null;
}

/**
 * Play button + native <dialog> (focus trap, Esc, and top-layer handled by the browser).
 * `src` can be a YouTube link or a direct video file. YouTube is only loaded once the visitor opens the video
 * (privacy-enhanced youtube-nocookie.com domain, nothing is requested before the click) and is unloaded on close,
 * which also stops playback.
 * With `label` the opener is a text button; without it, the round play icon that sits on top of a poster image.
 */
export function VideoModal({ videoId, src, title, label }: { videoId: string; src: string | null; title: string; label?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState("");
  const unlock = useRef<(() => void) | null>(null);
  const ytId = youtubeId(src);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      unlock.current?.(); // the page behind the video scrolls again
      unlock.current = null;
      video.current?.pause();
      setOpen(false); // unmounts the YouTube frame, which stops the video
      setStarted(false);
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  // Report start / end of the YouTube video to analytics, using the player's own messages.
  useEffect(() => {
    if (!open || !ytId) return;
    let counted = false;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== YOUTUBE_ORIGIN || e.source !== frame.current?.contentWindow) return;
      let data: { event?: string; info?: number } | null = null;
      try {
        data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      } catch {
        return;
      }
      if (data?.event !== "onStateChange") return;
      if (data.info === 1 && !counted) {
        counted = true;
        track("video_start", { video_id: videoId });
      }
      if (data.info === 0) track("video_complete", { video_id: videoId });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [open, ytId, videoId]);

  const show = () => {
    setOrigin(window.location.origin);
    unlock.current ??= lockScroll(); // freeze the page behind the video
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <>
      {label ? (
        <button type="button" className="btn btn--outline" onClick={show}>
          <Roll>{label}</Roll>
        </button>
      ) : (
        <button type="button" className="play" aria-label={`Play video: ${title}`} onClick={show}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.500v15l13-7.500z" fill="currentColor" />
          </svg>
        </button>
      )}
      <dialog
        ref={dialog}
        className="modal"
        data-lenis-prevent
        aria-label={title}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <button type="button" className="modal__close" aria-label="Close video" onClick={() => dialog.current?.close()}>
          ×
        </button>
        {ytId ? (
          open && (
            <iframe
              ref={frame}
              className="modal__frame"
              title={title}
              src={`${YOUTUBE_ORIGIN}/embed/${ytId}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(origin)}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              // ask the player to report its state (playing / ended) back to this page
              onLoad={() => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), YOUTUBE_ORIGIN)}
            />
          )
        ) : src ? (
          <video
            ref={video}
            src={src}
            controls
            playsInline
            onPlay={() => {
              if (!started) {
                setStarted(true);
                track("video_start", { video_id: videoId });
              }
            }}
            onEnded={() => track("video_complete", { video_id: videoId })}
          />
        ) : (
          <p className="modal__empty">Video coming soon.</p>
        )}
      </dialog>
    </>
  );
}
