import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Button } from "@/components/ui/Button";
import { NotFoundArt } from "@/components/ui/NotFoundArt";
import { getSiteContent } from "@/lib/strapi/client";

export const metadata = { title: "Page not found | IntelliSOFT Consulting", robots: { index: false } };

const LINKS = [
  { title: "Our Work", text: "Explore our digital health projects.", href: "/work" },
  { title: "Solutions", text: "Find expertise for your health system.", href: "/#solutions" },
  { title: "Talk to Us", text: "Connect with our Nairobi team.", href: "/contact" },
];

/** The 404 page: still has the site header and footer, and gives visitors somewhere useful to go. */
export default async function NotFound() {
  const { settings } = await getSiteContent();
  return (
    <>
      <SiteHeader settings={settings} />
      <main id="main" className="nf">
        <div className="nf__inner">
          <div className="nf__art">
            <NotFoundArt />
          </div>
          <h1 className="nf__title">A missing page. Not a dead end.</h1>
          <p className="nf__text">
            The page you&apos;re looking for may have moved, or the link may be incorrect. Let&apos;s get you back to the right place.
          </p>
          <Button cta={{ label: "Return to homepage", url: "/", variant: "primary", trackingId: "404_home" }} location="not_found" arrow />

          <p className="nf__or">Or find what you need here</p>
          <ul className="nf__links">
            {LINKS.map((l) => (
              <li key={l.title}>
                <Link href={l.href} data-track="nav" data-track-location="not_found">
                  <span className="nf__ltitle">
                    {l.title}
                    <ArrowRight size={14} />
                  </span>
                  <span className="nf__ltext">{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
