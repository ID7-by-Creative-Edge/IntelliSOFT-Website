import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/Button";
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

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="workpage">
        <WorkHero page={page} />
        <ProjectExplorer label={page.filterLabel} selectionNote={page.selectionNote} totalLabel={page.totalLabel} studies={studies} />

        <section className="wcta" aria-labelledby="wcta-h">
          <div className="wcta__inner">
            <div>
              {page.ctaEyebrow && <p className="wcta__eyebrow">{page.ctaEyebrow}</p>}
              <h2 id="wcta-h">{page.ctaHeading}</h2>
              {page.ctaText && <p>{page.ctaText}</p>}
            </div>
            <div className="wcta__buttons">
              <Button cta={page.cta} location="work_closing" arrow />
              {page.ctaSecondary && <Button cta={page.ctaSecondary} location="work_closing" arrow />}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
