import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CategorySolutions, Deliver, Problem, Projects, Quotes, SolutionHero, SolutionQuestions, Steps } from "@/components/solutions/SolutionSections";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";
import { getSiteContent, getSolutionPage } from "@/lib/strapi/client";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = await getSolutionPage(slug);
  if (!page) return { title: "Page not found" };
  return buildMetadata(
    page.seo ?? { metaTitle: `${page.title} | IntelliSOFT`, metaDescription: (page.intro ?? page.heading).slice(0, 170) },
    `/solutions/${slug}`,
  );
}

export default async function SolutionPageRoute({ params }: Params) {
  const { slug } = await params;
  const [{ settings }, page] = await Promise.all([getSiteContent(), getSolutionPage(slug)]);
  if (!page) notFound();

  const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }];
  if (page.parentTitle && page.parentUrl) crumbs.push({ label: page.parentTitle, href: page.parentUrl });
  crumbs.push({ label: page.title });

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="solpage">
        <SolutionHero page={page} />
        <Breadcrumbs items={crumbs} />
        <Problem page={page} />
        <Deliver page={page} />
        <CategorySolutions page={page} />
        <Steps page={page} />
        <Projects page={page} />
        <Quotes page={page} />
        <SolutionQuestions page={page} />
        <CtaBand
          tone="brand"
          eyebrow={page.closeEyebrow}
          heading={page.closeHeading}
          text={page.closeText}
          cta={page.closeCta}
          secondary={page.closeCtaSecondary}
          location={`solution_${slug}_closing`}
        />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
