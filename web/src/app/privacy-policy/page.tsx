import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalView } from "@/components/legal/LegalView";
import { getLegalPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";

const SLUG = "privacy-policy";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getLegalPage(SLUG);
  if (!page?.seo) return { title: page?.title ?? "Privacy Policy" };
  return buildMetadata(page.seo, `/${SLUG}`);
}

export default async function PrivacyPolicyPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getLegalPage(SLUG)]);
  if (!page) notFound();
  return <LegalView page={page} settings={settings} />;
}
