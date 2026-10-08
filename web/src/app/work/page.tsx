import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ClosingCta } from "@/components/work/ClosingCta";
import { ExpertiseBand } from "@/components/work/ExpertiseBand";
import { ProjectExplorer } from "@/components/work/ProjectExplorer";
import { WorkHero } from "@/components/work/WorkHero";
import { getCaseStudies, getCaseStudiesPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getCaseStudiesPage();
  return buildMetadata(page.seo, "/work");
}

export default async function WorkPage() {
  const [{ settings }, page, studies] = await Promise.all([getSiteContent(), getCaseStudiesPage(), getCaseStudies()]);
  const featured = studies.find((s) => s.featured) ?? studies[0];

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="workpage">
        <WorkHero page={page} featured={featured} />
        <ProjectExplorer eyebrow={page.listEyebrow} heading={page.listHeading} studies={studies} />
        <ExpertiseBand page={page} />
        <ClosingCta eyebrow={page.ctaEyebrow} heading={page.ctaHeading} text={page.ctaText} cta={page.cta} location="work_closing" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
