import NextImage, { type ImageProps } from "next/image";

// /public images are pre-converted WebP (scripts/optimize-images.mjs), served unoptimized: re-encoding would degrade
// them and make lossless logos lossy. CMS uploads go through next/image (WebP q85, next.config.ts).
export default function SiteImage(props: ImageProps) {
  const local = typeof props.src === "string" && props.src.startsWith("/") && !props.src.startsWith("//");
  return <NextImage {...props} unoptimized={props.unoptimized ?? local} quality={props.quality ?? 85} />;
}
