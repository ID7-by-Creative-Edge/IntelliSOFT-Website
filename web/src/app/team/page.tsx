import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { CareersBand, Group, TeamHero } from "@/components/team/TeamSections";
import { getSiteContent, getTeamPage } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getTeamPage();
  return buildMetadata(page.seo, "/team");
}

export default async function TeamPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getTeamPage()]);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} current="/about" />
      <main id="main" className="teampage">
        <TeamHero page={page} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Our team" }]} />
        {page.groups.map((g, i) => (
          <Group key={g.heading} group={g} index={i} />
        ))}
        <CareersBand page={page} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
