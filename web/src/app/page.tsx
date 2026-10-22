import type { Metadata } from "next";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Build the page when it is requested, not while the site is being built: the CMS is not running during
// `docker build`, so a pre-built page would contain the placeholder content. (The CMS responses are still cached for
// an hour, and refreshed immediately by the publish webhook: see docs/MAINTENANCE.md.)
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { homepage } = await getSiteContent();
  return buildMetadata(homepage.seo);
}

export default async function HomePage() {
  const { settings, homepage } = await getSiteContent();
  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="home">
        {homepage.sections.map((s, i) => (
          <SectionRenderer key={`${s.__component}-${i}`} section={s} />
        ))}
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
