import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { Awards, MissionVision, Partners, Story, Team, Values } from "@/components/about/AboutSections";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ClosingCta } from "@/components/work/ClosingCta";
import { getAboutPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage();
  return buildMetadata(page.seo, "/about");
}

export default async function AboutPage() {
  const [{ settings, homepage }, page] = await Promise.all([getSiteContent(), getAboutPage()]);
  // the partner logos are the ones on the home page's "We are Trusted By" strip
  const strip = homepage.sections.find((s) => s.__component === "sections.logo-strip");
  const partners = strip && "partners" in strip ? strip.partners : [];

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
        <ClosingCta eyebrow={page.ctaEyebrow} heading={page.ctaHeading} text={page.ctaText} cta={page.cta} location="about_closing" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
