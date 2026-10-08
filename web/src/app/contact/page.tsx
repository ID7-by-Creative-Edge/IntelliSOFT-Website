import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactHero } from "@/components/sections/ContactHero";
import { ContactMap } from "@/components/sections/ContactMap";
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
        <ContactHero heading={page.heading} intro={page.intro} />

        <div className="section section--tight cpage__grid">
          <div className="cpage__info reveal">
            <ContactMap query={page.mapQuery} label={`Map showing ${page.mapQuery}`} />
            <dl className="cdetails">
              {page.details.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>
                    {/phone/i.test(d.label) ? (
                      <a href={`tel:${d.value.replace(/[^\d+]/g, "")}`}>{d.value}</a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="cpage__form reveal">
            <EnquiryForm
              formId="contact_page"
              submitLabel={page.submitLabel}
              footnote={page.footnote}
              buttonClass="btn--brand"
            />
          </div>
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
