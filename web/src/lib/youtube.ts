const YOUTUBE = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;

/** The 11-character id of a YouTube link (watch, share, embed or shorts URL), or null for anything else. */
export function youtubeId(url: string | null | undefined) {
  return url?.match(YOUTUBE)?.[1] ?? null;
}
