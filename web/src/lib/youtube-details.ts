import { youtubeThumbnail } from "./youtube.ts";

export interface YoutubeDetails {
  title: string | null;
  description: string | null;
  thumbnail: string;
}

const ONE_DAY = 60 * 60 * 24;
const MAX_DESCRIPTION = 600;
const HEADERS = { "User-Agent": "Mozilla/5.0 (compatible; IntelliSOFT-site)", "Accept-Language": "en" };

const decodeEntities = (text: string) =>
  text.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

/** A description that fits the page: blank runs squeezed, cut at a word with an ellipsis. */
export function tidyDescription(raw: string, max = MAX_DESCRIPTION) {
  const text = raw.replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

/** Pulls the title and the full description out of a YouTube watch page (the page's own data, not the 160-character meta tag). */
export function readWatchPage(html: string): Pick<YoutubeDetails, "title" | "description"> {
  const title = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1];
  const full = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/)?.[1];
  let description: string | null = null;
  if (full) {
    try {
      description = JSON.parse(`"${full}"`);
    } catch {
      description = null;
    }
  }
  description ??= html.match(/<meta property="og:description" content="([^"]*)"/)?.[1]?.trim() ?? null;
  return { title: title ? decodeEntities(title) : null, description: description ? tidyDescription(decodeEntities(description)) : null };
}

const exists = (url: string) =>
  fetch(url, { method: "HEAD", next: { revalidate: ONE_DAY }, signal: AbortSignal.timeout(4000) })
    .then((r) => r.ok)
    .catch(() => false);

/**
 * What YouTube says about a video: title, description and the best thumbnail. Read on the server and cached for a day,
 * so visitors never contact YouTube before pressing play. If YouTube is slow or changes its page, the video still shows
 * (with the plain thumbnail and no description).
 */
export async function getYoutubeDetails(id: string): Promise<YoutubeDetails> {
  const [page, hasMaxRes] = await Promise.all([
    fetch(`https://www.youtube.com/watch?v=${id}`, { headers: HEADERS, next: { revalidate: ONE_DAY }, signal: AbortSignal.timeout(5000) })
      .then((r) => (r.ok ? r.text() : ""))
      .catch(() => ""),
    exists(youtubeThumbnail(id, "maxresdefault")),
  ]);
  return { ...readWatchPage(page), thumbnail: youtubeThumbnail(id, hasMaxRes ? "maxresdefault" : "hqdefault") };
}
