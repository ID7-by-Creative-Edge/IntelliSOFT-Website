import type { Metadata } from "next";
import { CareersHero, Life, Questions, Roles, Why, Work } from "@/components/careers/CareersSections";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getCareersPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getCareersPage();
  return buildMetadata(page.seo, "/careers");
}

export default async function CareersPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getCareersPage()]);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="carpage">
        <CareersHero page={page} />
        <Why page={page} />
        <Work page={page} />
        <Life page={page} />
        <Roles page={page} />
        <Questions page={page} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
