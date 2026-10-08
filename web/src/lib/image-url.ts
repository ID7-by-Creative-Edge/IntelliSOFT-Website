/**
 * URL for an image that cannot use <Image> (an SVG <image>, for example). Files in /public are used as they are;
 * anything else goes through the site's own image route, which returns a resized WebP (quality 85). That also means a
 * visitor's browser never has to reach the CMS directly (inside Docker the CMS address is private).
 * `width` must be one of Next's standard sizes (640, 750, 828, 1080, 1200, 1920...).
 */
export function optimizedImageUrl(src: string, width: number) {
  if (src.startsWith("/") && !src.startsWith("//")) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=85`;
}
