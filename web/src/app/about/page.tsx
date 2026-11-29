import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { Awards, MissionVision, Partners, Story, Team, Values } from "@/components/about/AboutSections";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CtaBand } from "@/components/ui/CtaBand";
import { getAboutPage, getSiteContent, homepagePartners } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Always reads the CMS fresh; see app/page.tsx.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage();
  return buildMetadata(page.seo, "/about");
}

export default async function AboutPage() {
  const [{ settings, homepage }, page] = await Promise.all([getSiteContent(), getAboutPage()]);
  const partners = homepagePartners(homepage);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} current="/about" />
      <main id="main" className="aboutpage">
        <AboutHero page={page} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        <Story page={page} />
        <MissionVision page={page} />
        <Values page={page} />
        <Team page={page} />
        <Awards page={page} />
        <Partners page={page} partners={partners} />
        <CtaBand eyebrow={page.ctaEyebrow} heading={page.ctaHeading} text={page.ctaText} cta={page.cta} location="about_closing" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
