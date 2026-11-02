import type { MetadataRoute } from "next";
import { audiencePageLive } from "@/lib/features";
import { hasPage } from "@/lib/articles";
import { getArticles, getAudiencePages, getCaseStudies, getSolutionPages } from "@/lib/strapi/client";
import { SITE_URL } from "@/lib/seo/metadata";

/** The pages of the site: the homepage, contact, the case-study list each solution page and each case study, and (once approved) each "Who we work with" page. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [studies, allAudiences, solutions, articles] = await Promise.all([getCaseStudies(), getAudiencePages(), getSolutionPages(), getArticles()]);
  const audiences = allAudiences.filter((p) => audiencePageLive(p.slug));
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...audiences.map((p) => ({ url: `${SITE_URL}/who-we-work-with/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/team`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-use`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/careers`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/solutions`, changeFrequency: "monthly", priority: 0.9 },
    ...solutions.map((p) => ({ url: `${SITE_URL}/solutions/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/ai-in-health`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.8 },
    ...studies.filter((s) => s.story?.length).map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: `${SITE_URL}/insights`, changeFrequency: "weekly", priority: 0.7 },
    ...articles.filter(hasPage).map((a) => ({ url: `${SITE_URL}/insights/${a.slug}`, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];
}
