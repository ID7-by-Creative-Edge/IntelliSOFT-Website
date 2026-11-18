const YOUTUBE = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;

/** The 11-character id of a YouTube link (watch, share, embed or shorts URL), or null for anything else. */
export function youtubeId(url: string | null | undefined) {
  return url?.match(YOUTUBE)?.[1] ?? null;
}

/** The YouTube thumbnail as a WebP. Always exists (hqdefault is 4:3 with black bars: show it with `object-fit: cover` in a 16:9 frame). */
export const youtubeThumbnail = (id: string, size: "hqdefault" | "maxresdefault" = "hqdefault") => `https://i.ytimg.com/vi_webp/${id}/${size}.webp`;
