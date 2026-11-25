import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactHero } from "@/components/sections/ContactHero";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { ContactFaq } from "@/components/sections/ContactFaq";
import { ContactMotion } from "@/components/sections/ContactMotion";
import { ContactMap } from "@/components/sections/ContactMap";
import { ContactRfp } from "@/components/sections/ContactRfp";
import { getContactPage, getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { ContactPageSchema, OrganizationSchema } from "@/lib/seo/schema";

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage();
  return buildMetadata(page.seo, "/contact");
}

export default async function ContactPage() {
  const [{ settings }, page] = await Promise.all([getSiteContent(), getContactPage()]);

  return (
    <>
      <OrganizationSchema settings={settings} />
      <ContactPageSchema settings={settings} page={page} />
      <SiteHeader settings={settings} />
      <main id="main" className="cpage">
        <ContactMotion />
        <ContactHero heading={page.heading} intro={page.intro} />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <div className="section section--tight cpage__grid">
          <div className="cpage__info reveal">
            <h2 className="cpage__h">{page.locationHeading ?? "Our Location"}</h2>
            <ContactMap query={page.mapQuery} label={`Map showing ${page.mapQuery}`} />
            <ContactDetails details={page.details} />
          </div>

          <div className="cpage__form reveal">
            <h2 className="cpage__h">{page.formHeading ?? "Contact form"}</h2>
            {page.formIntro && <p className="cpage__formintro">{page.formIntro}</p>}
            <EnquiryForm
              full
              formId="contact_page"
              submitLabel={page.submitLabel}
              footnote={page.footnote}
              buttonClass="btn--brand"
              messageLabel="What are you working on?"
              fieldConfig={page.formFields}
            />
          </div>
        </div>

        <div className="section section--tight cpage__more">
          <ContactRfp page={page} />
          <ContactFaq heading={page.faqHeading} faqs={page.faqs ?? []} />
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
