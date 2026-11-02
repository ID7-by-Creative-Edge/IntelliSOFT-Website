import type { Metadata } from "next";
import { AiHero, Approach, Questions, Work } from "@/components/ai/AiSections";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";
import { getAiHealthPage, getSiteContent } from "@/lib/strapi/client";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAiHealthPage();
  return buildMetadata(page.seo, "/ai-in-health");
}

export default async function AiHealthPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getAiHealthPage()]);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="aipage">
        <AiHero page={page} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI in Health" }]} />
        <Approach page={page} />
        <Work page={page} />
        <Questions page={page} />
        <CtaBand
          eyebrow={page.ctaEyebrow}
          heading={page.ctaHeading}
          cta={page.ctaPrimary}
          secondary={page.ctaSecondary}
          location="ai_page_closing"
        />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
