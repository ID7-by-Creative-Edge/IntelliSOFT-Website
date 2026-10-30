import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FindSolution } from "@/components/solutions/FindSolution";
import { LayerSection } from "@/components/solutions/LayerSection";
import { SolutionsHero } from "@/components/solutions/SolutionsHero";
import { getSiteContent, getSolutionsPage } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getSolutionsPage();
  return buildMetadata(page.seo, "/solutions");
}

export default async function SolutionsPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getSolutionsPage()]);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} current="/solutions" />
      <main id="main" className="solpage">
        <SolutionsHero page={page} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
        {page.layers.map((layer, i) => (
          <LayerSection key={layer.slug} layer={layer} index={i} total={page.layers.length} label={page.layersLabel ?? ""} />
        ))}
        <FindSolution page={page} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
