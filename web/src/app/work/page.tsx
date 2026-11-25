import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CtaBand } from "@/components/ui/CtaBand";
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

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ country?: string }> }) {
  const [{ settings }, page, studies, params] = await Promise.all([getSiteContent(), getCaseStudiesPage(), getCaseStudies(), searchParams]);
  const initialCountry = params.country ?? "";

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="workpage">
        <WorkHero page={page} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Our Work" }]} />
        <ProjectExplorer label={page.filterLabel} selectionNote={page.selectionNote} totalLabel={page.totalLabel} studies={studies} initialCountry={initialCountry} />

        <CtaBand
          eyebrow={page.ctaEyebrow}
          heading={page.ctaHeading}
          text={page.ctaText}
          cta={page.cta}
          secondary={page.ctaSecondary}
          location="work_closing"
        />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
