import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceHero } from "@/components/audience/AudienceHero";
import { Challenge, Conversation, Faq, Help, Lens, Outcomes, RelatedCases, Working } from "@/components/audience/AudienceSections";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AUDIENCE_PAGES_ENABLED } from "@/lib/features";
import { getAudiencePage, getContactPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  if (!AUDIENCE_PAGES_ENABLED) return { title: "Page not found" };
  const { slug } = await params;
  const page = await getAudiencePage(slug);
  if (!page) return { title: "Page not found" };
  return buildMetadata(
    page.seo ?? { metaTitle: `${page.title} | IntelliSOFT`, metaDescription: page.hero.intro.slice(0, 170) },
    `/who-we-work-with/${slug}`,
  );
}

export default async function AudiencePageRoute({ params }: Params) {
  if (!AUDIENCE_PAGES_ENABLED) notFound(); // hidden until the designs are approved (see lib/features.ts)
  const { slug } = await params;
  const [{ settings }, page, contact] = await Promise.all([getSiteContent(), getAudiencePage(slug), getContactPage()]);
  if (!page) notFound();

  const phone = contact.details.find((d) => /phone/i.test(d.label))?.value;

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="audpage">
        <AudienceHero title={page.title} hero={page.hero} />
        <Challenge block={page.challenge} />
        <Lens block={page.lens} />
        <Help block={page.help} />
        <Outcomes block={page.outcomes} />
        <RelatedCases block={page.cases} cases={page.relatedCases ?? []} />
        <Working block={page.working} />
        <Faq block={page.faq} />
        <Conversation
          block={page.conversation}
          messageLabel={page.messageLabel}
          formNote={page.formNote}
          formId={`audience_${slug}`}
          location="Nairobi, Kenya"
          address="One Padmore Place, George Padmore Road"
          phone={phone}
        />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
