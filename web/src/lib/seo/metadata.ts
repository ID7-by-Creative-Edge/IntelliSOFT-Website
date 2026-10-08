import type { Metadata } from "next";
import type { Seo } from "@/types/content";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200").replace(/\/$/, "");

/**
 * Search engines may index the site only when ALLOW_INDEXING=true is set (at build time). Anything else, including
 * forgetting the setting, keeps every page, the robots file and every response out of search results, so a staging or
 * preview address can never be indexed by accident. Switch it on at launch.
 */
export const INDEXING_ALLOWED = process.env.ALLOW_INDEXING === "true";

export function buildMetadata(seo: Seo, path = "/"): Metadata {
  const canonical = seo.canonicalUrl ?? `${SITE_URL}${path}`;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical },
    robots: seo.noIndex || !INDEXING_ALLOWED ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      siteName: "IntelliSOFT Consulting",
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: canonical,
      images: seo.shareImage ? [{ url: seo.shareImage.url }] : undefined,
    },
    twitter: { card: "summary_large_image", title: seo.metaTitle, description: seo.metaDescription },
  };
}
