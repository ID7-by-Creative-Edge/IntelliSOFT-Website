import type { Metadata } from "next";
import type { Seo } from "@/types/content";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3200").replace(/\/$/, "");

// Indexing is opt-in: unless ALLOW_INDEXING=true at build time, every page is noindex and robots.txt disallows all.
// Keeps staging out of Google. Flip at launch.
export const INDEXING_ALLOWED = process.env.ALLOW_INDEXING === "true";

const ellipsize = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`);

/** A minimal Seo for a page whose own CMS entry has none yet, kept to the same limits the CMS enforces (title <= 70, description <= 170). */
export function fallbackSeo(title: string, description: string): Seo {
  return {
    metaTitle: ellipsize(`${title} | IntelliSOFT`, 70),
    metaDescription: ellipsize(description, 170),
  };
}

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
