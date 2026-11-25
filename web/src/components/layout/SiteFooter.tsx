import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { AfricaNetwork } from "@/components/ui/AfricaNetwork";
import { CookieSettingsButton } from "@/components/layout/CookieSettingsButton";
import { LetterReveal } from "@/components/ui/LetterReveal";
import { Roll } from "@/components/ui/Roll";
import type { SiteSettings } from "@/types/content";
import { FooterWordmark } from "./FooterWordmark";
import { SocialIcons } from "./SocialIcons";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const [place, reach] = settings.address.split("\n");
  return (
    <footer className="footer" id="about">
      <AfricaNetwork />
      <div className="footer__inner">
        <div className="footer__grid">
          <div className="footer__about reveal">
            <p className="footer__place">
              <LetterReveal text={place} />
              {reach && (
                <>
                  <br />
                  <LetterReveal text={reach} offset={place.length} />
                </>
              )}
            </p>
            <p className="footer__summary">{settings.summary}</p>
          </div>
          <div className="footer__logo reveal">
            {settings.logo && (
              <Image
                src={settings.logo.url}
                alt={settings.siteName}
                width={170}
                height={Math.round(170 * ((settings.logo.height ?? 394) / (settings.logo.width ?? 640)))}
                className="footer__logo-img"
              />
            )}
            <p>{settings.tagline}</p>
          </div>
          <nav className="footer__cols reveal" aria-label="Footer">
            {settings.footerColumns.map((col) => (
              <div key={col.title}>
                <h2 className="footer__col-title">{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.url} data-track="nav" data-track-location="footer">
                        <Roll>{l.label}</Roll>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="footer__legal">
          <span>{settings.copyright}</span>
          <div className="footer__legal-end">
            <span>{settings.ownership}</span>
            <CookieSettingsButton />
            <SocialIcons links={settings.socialLinks} />
          </div>
        </div>
        <FooterWordmark text={settings.siteName.split(" ")[0]} />
      </div>
    </footer>
  );
}
