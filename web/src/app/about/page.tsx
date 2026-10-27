import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { Awards, MissionVision, Story, Team, Values, } from "@/components/about/AboutSections";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ClosingCta } from "@/components/work/ClosingCta";
import { getAboutPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

type Partner = {
  name: string;
  logo: string;
  url?: string;
};

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage();
  return buildMetadata(page.seo, "/about");
}

export default async function AboutPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getAboutPage()]);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} current="/about" />
      <main id="main" className="aboutpage">
        <AboutHero page={page} />
        <Story page={page} />
        <MissionVision page={page} />
        <Values page={page} />
        {/* <Why page={page} /> */}
        <Team page={page} />
        {/* <Awards page={page} /> */}
        <ClosingCta eyebrow={page.ctaEyebrow} heading={page.ctaHeading} text={page.ctaText} cta={page.cta} location="about_closing" />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
