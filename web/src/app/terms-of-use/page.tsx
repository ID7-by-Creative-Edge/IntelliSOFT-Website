import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalView } from "@/components/legal/LegalView";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getLegalPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

const SLUG = "terms-of-use";

// Always reads the CMS fresh; see app/page.tsx.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPage(SLUG);
  if (!page?.seo) return { title: page?.title ?? "Terms of Use" };
  return buildMetadata(page.seo, `/${SLUG}`);
}

export default async function TermsOfUsePage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getLegalPage(SLUG)]);
  if (!page) notFound();
  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <LegalView page={page} />
      <SiteFooter settings={settings} />
    </>
  );
}
