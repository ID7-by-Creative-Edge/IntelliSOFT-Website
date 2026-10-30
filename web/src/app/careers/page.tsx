import type { Metadata } from "next";
import { CareersHero, Roles, Why } from "@/components/careers/CareersSections";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Careers" }]} />
        <Why page={page} />
        <Roles page={page} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
