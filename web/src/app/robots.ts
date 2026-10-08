import type { MetadataRoute } from "next";
import { INDEXING_ALLOWED, SITE_URL } from "@/lib/seo/metadata";

export default function robots(): MetadataRoute.Robots {
  // not launched yet: ask every crawler to stay out (see INDEXING_ALLOWED)
  if (!INDEXING_ALLOWED) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
