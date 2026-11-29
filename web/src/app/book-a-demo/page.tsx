import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalBooking } from "@/components/book-a-demo/CalBooking";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getSiteContent } from "@/lib/strapi/client";
import { buildMetadata } from "@/lib/seo/metadata";
import { OrganizationSchema } from "@/lib/seo/schema";

export function generateMetadata(): Metadata {
  return buildMetadata(
    {
      metaTitle: "Schedule a Demo | IntelliSOFT Consulting",
      metaDescription: "Schedule a 30 or 60 minute demo of IntelliSOFT's health information systems. Pick a time and we'll send the calendar invite.",
    },
    "/book-a-demo",
  );
}

// Always reads the CMS fresh; see app/page.tsx.
export const dynamic = "force-dynamic";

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
  const rawLink = process.env.NEXT_PUBLIC_CALCOM_LINK;
  if (!rawLink) notFound();
  const calLink = rawLink.replace(/^\/+|\/+$/g, "");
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
              <ul className="cdetails">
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
              <CalBooking calLink={calLink} />
            </div>
          </div>
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
