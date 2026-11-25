import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceHero } from "@/components/audience/AudienceHero";
import { Challenge, Conversation, Faq, Help, Lens, Outcomes, PartnerLogos, RelatedCases, Showcase, Working } from "@/components/audience/AudienceSections";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import type { AudienceSectionKey } from "@/types/content";
import { audiencePageLive } from "@/lib/features";
import { getAudiencePage, getContactPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

const DEFAULT_ORDER: AudienceSectionKey[] = ["challenge", "lens", "help", "outcomes", "cases", "working", "faq", "conversation"];

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  if (!audiencePageLive(slug)) return { title: "Page not found" };
  const page = await getAudiencePage(slug);
  if (!page) return { title: "Page not found" };
  return buildMetadata(
    page.seo ?? { metaTitle: `${page.title} | IntelliSOFT`, metaDescription: page.hero.intro.slice(0, 170) },
    `/who-we-work-with/${slug}`,
  );
}

export default async function AudiencePageRoute({ params }: Params) {
  const { slug } = await params;
  if (!audiencePageLive(slug)) notFound(); // hidden until the designs are approved (see lib/features.ts)
  const [{ settings, homepage }, page, contact] = await Promise.all([getSiteContent(), getAudiencePage(slug), getContactPage()]);
  const strip = homepage.sections.find((s) => s.__component === "sections.logo-strip");
  const partners = strip && "partners" in strip ? strip.partners : [];
  if (!page) notFound();

  const phone = contact.details.find((d) => /phone/i.test(d.label))?.value;

  // The order is the usual one unless a page's design differs (page.sectionOrder).
  const sections: Record<AudienceSectionKey, React.ReactNode> = {
    challenge: <Challenge key="challenge" block={page.challenge} />,
    lens: <Lens key="lens" block={page.lens} />,
    help: <Help key="help" block={page.help} />,
    outcomes: <Outcomes key="outcomes" block={page.outcomes} />,
    cases: <RelatedCases key="cases" block={page.cases} cases={page.relatedCases ?? []} />,
    working: <Working key="working" block={page.working} />,
    faq: <Faq key="faq" block={page.faq} />,
    product: page.showcase ? <Showcase key="product" block={page.showcase} /> : null,
    logos: page.logos ? <PartnerLogos key="logos" block={page.logos} partners={partners} /> : null,
    conversation: (
      <Conversation
        key="conversation"
        block={page.conversation}
        messageLabel={page.messageLabel}
        formNote={page.formNote}
        formId={`audience_${slug}`}
        location="Nairobi, Kenya"
        address="One Padmore Place, George Padmore Road"
        phone={phone}
        recipientEmail={process.env.LEAD_AUDIENCE_EMAIL}
      />
    ),
  };
  const order = page.sectionOrder?.length ? page.sectionOrder : DEFAULT_ORDER;

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="audpage">
        <AudienceHero hero={page.hero} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Who We Work With", href: "/#audiences" }, { label: page.title }]} />
        {order.map((key) => sections[key])}
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
