import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceHero } from "@/components/audience/AudienceHero";
import { Challenge, Conversation, Faq, Help, Lens, Outcomes, PartnerLogos, RelatedCases, Showcase, Working } from "@/components/audience/AudienceSections";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { kind } from "@/components/sections/ContactDetails";
import type { AudienceSectionKey } from "@/types/content";
import { getAudiencePage, getContactPage, getSiteContent, homepagePartners } from "@/lib/strapi/client";
import { buildMetadata, fallbackSeo } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

// Always reads the CMS fresh; see app/page.tsx.
export const dynamic = "force-dynamic";

const DEFAULT_ORDER: AudienceSectionKey[] = ["challenge", "help", "product", "logos", "cases", "faq", "conversation"];

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = await getAudiencePage(slug);
  if (!page) return { title: "Page not found" };
  return buildMetadata(
    page.seo ?? fallbackSeo(page.title, page.hero.intro),
    `/who-we-work-with/${slug}`,
  );
}

export default async function AudiencePageRoute({ params }: Params) {
  const { slug } = await params;
  const [{ settings, homepage }, page, contact] = await Promise.all([getSiteContent(), getAudiencePage(slug), getContactPage()]);
  const partners = homepagePartners(homepage);
  if (!page) notFound();

  const phone = contact.details.find((d) => kind(d.label) === "phone")?.value;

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
        recipient={process.env.LEAD_AUDIENCE_EMAIL ? "audience" : undefined}
      />
    ),
  };
  const order = page.sectionOrder?.length ? page.sectionOrder : DEFAULT_ORDER;

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} current={`/who-we-work-with/${slug}`} />
      <main id="main" className="audpage">
        <AudienceHero hero={page.hero} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Who We Work With", href: "/#audiences" }, { label: page.title }]} />
        {order.map((key) => sections[key])}
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
