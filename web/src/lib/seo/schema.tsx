import { headers } from "next/headers";
import type { ContactPage, SiteSettings } from "@/types/content";
import { SITE_URL } from "./metadata";

/** Organization JSON-LD. `<` is escaped so CMS content can't close the script tag. */
export async function OrganizationSchema({ settings }: { settings: SiteSettings }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.siteName,
    url: SITE_URL,
    logo: settings.logo ? new URL(settings.logo.url, SITE_URL).toString() : undefined,
    description: settings.summary,
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
    areaServed: "Africa",
  };
  return <JsonLd data={data} />;
}

/** ContactPage JSON-LD: the page, plus the office's address and phone as listed on it. */
export async function ContactPageSchema({ settings, page }: { settings: SiteSettings; page: ContactPage }) {
  const detail = (re: RegExp) => page.details.find((d) => re.test(d.label))?.value;
  const data = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: page.seo.metaTitle,
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "Organization",
      name: settings.siteName,
      url: SITE_URL,
      telephone: detail(/phone/i),
      address: {
        "@type": "PostalAddress",
        streetAddress: detail(/location|located/i),
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
    },
  };
  return <JsonLd data={data} />;
}

// The CSP (src/middleware.ts) has no 'unsafe-inline', so this inline <script> needs the request's nonce
// or the browser silently drops it (no error, script just never runs).
async function JsonLd({ data }: { data: Record<string, unknown> }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
