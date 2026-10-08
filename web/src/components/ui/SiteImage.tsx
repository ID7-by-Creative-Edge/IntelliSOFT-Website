import NextImage, { type ImageProps } from "next/image";

/**
 * The site's <Image>. Project rule: every image is a small, high-quality WebP.
 *
 * - Files shipped in /public were already converted to WebP with `scripts/optimize-images.mjs`. They are served exactly
 *   as they are (`unoptimized`): letting Next compress them again would only lower their quality, and would turn
 *   lossless logos into lossy ones.
 * - Anything else (images uploaded in Strapi, in whatever format) goes through Next's optimiser, which resizes it and
 *   always returns WebP at quality 85 (see `images` in next.config.ts).
 */
export default function SiteImage(props: ImageProps) {
  const local = typeof props.src === "string" && props.src.startsWith("/") && !props.src.startsWith("//");
  return <NextImage {...props} unoptimized={props.unoptimized ?? local} quality={props.quality ?? 85} />;
}
