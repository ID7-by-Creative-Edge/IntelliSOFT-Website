import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getSiteContent } from "@/lib/strapi/client";
import { OrganizationSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Book a Demo | IntelliSOFT Consulting",
  description: "Pick a time for a demo of IntelliSOFT's health information systems. The invitation, with a Google Meet link, arrives by email.",
};

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

/** The booking page on Cal.com, as "account/event" (for example "intellisoft/demo"). Without it the demo button goes to the contact form. */
const CALCOM_LINK = process.env.NEXT_PUBLIC_CALCOM_LINK?.replace(/^\/+|\/+$/g, "");

export default async function BookDemoPage() {
  if (!CALCOM_LINK) redirect("/contact");
  const { settings } = await getSiteContent();

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="legalpage">
        <div className="legal__band" aria-hidden="true" />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Book a demo" }]} />
        <div className="legal">
          <p className="legal__eyebrow">Book a demo</p>
          <h1 className="legal__title">Pick a time that suits you</h1>
          <p className="legal__intro">Choose a slot and we will send a calendar invitation with a Google Meet link.</p>
          <iframe
            className="booking"
            title="Book a demo with IntelliSOFT"
            src={`https://cal.com/${CALCOM_LINK}?embed=true&layout=month_view`}
            loading="lazy"
          />
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
