import type { Metadata } from "next";
import { CalBooking } from "@/components/book-a-demo/CalBooking";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getSiteContent } from "@/lib/strapi/client";
import { OrganizationSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Schedule a Demo | IntelliSOFT Consulting",
  description: "Pick a time for a demo of IntelliSOFT's health information systems. The invitation, with a Google Meet link, arrives by email.",
};

// Built per request so it always reads the CMS (see the note in app/page.tsx).
export const dynamic = "force-dynamic";

/** The booking page on Cal.com, as "account/event" (for example "intellisoft/demo"). */
const CALCOM_LINK = process.env.NEXT_PUBLIC_CALCOM_LINK!.replace(/^\/+|\/+$/g, "");

const DETAILS = [
  {
    label: "Duration",
    value: "30 to 60 mins",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  },
  {
    label: "Platform",
    value: "Google Meet",
    icon: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></>,
  },
  {
    label: "Focus",
    value: "Tailored to your health system",
    icon: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.6" fill="currentColor" /></>,
  },
];

export default async function BookDemoPage() {
  const { settings } = await getSiteContent();

  return (
    <>
      <OrganizationSchema settings={settings} />
      <SiteHeader settings={settings} />
      <main id="main" className="legalpage legal--booking">
        <div className="legal__band" aria-hidden="true" />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Schedule a demo" }]} />
        <div className="legal">
          <p className="legal__eyebrow">Schedule a demo</p>
          <div className="legal__split2">
            <div>
              <h1 className="legal__title">Pick a time that works for you</h1>
              <p className="legal__intro">We will send a calendar invitation with a Google Meet link once you confirm.</p>
              <ul className="cdetails" style={{ marginTop: 28 }}>
                {DETAILS.map((d) => (
                  <li key={d.label} className="cdetails__card">
                    <span className="cdetails__icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        {d.icon}
                      </svg>
                    </span>
                    <div>
                      <span className="cdetails__label">{d.label}</span>
                      <span className="cdetails__value">{d.value}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="cpage__form">
              <CalBooking calLink={CALCOM_LINK} />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
