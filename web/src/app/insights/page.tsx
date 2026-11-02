import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { InsightsBrowser } from "@/components/insights/InsightsBrowser";
import { Featured, InsightsHero, Publications } from "@/components/insights/InsightsSections";
import { Newsletter } from "@/components/insights/Newsletter";
import { pickFeatured } from "@/lib/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";
import { getArticles, getInsightsPage, getSiteContent } from "@/lib/strapi/client";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getInsightsPage();
  return buildMetadata(page.seo, "/insights");
}

export default async function InsightsRoute() {
  const [{ settings }, page, articles] = await Promise.all([getSiteContent(), getInsightsPage(), getArticles()]);
  const { lead, latest } = pickFeatured(articles);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="solpage">
        <InsightsHero page={page} />
        {lead && <Featured lead={lead} latest={latest} latestLabel={page.latestLabel} />}
        <InsightsBrowser articles={articles} heading={page.allHeading ?? "All insights"} />
        <Publications page={page} />
        <Newsletter eyebrow={page.newsletterEyebrow} heading={page.newsletterHeading} formId="insights_newsletter" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
