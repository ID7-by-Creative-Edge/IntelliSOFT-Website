import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Roll } from "@/components/ui/Roll";
import type { SiteSettings } from "@/types/content";
import { HeaderShell } from "./HeaderShell";
import { LanguageToggle } from "./LanguageToggle";
import { NavGroup } from "./NavGroup";

/** `current` is the path of the page being shown (for example "/solutions"): its link in the menu is marked. */
export function SiteHeader({ settings, current }: { settings: SiteSettings; current?: string }) {
  return (
    <HeaderShell
      brand={
        <Link href="/" className="header__brand" aria-label={`${settings.siteName} home`}>
          {settings.logo && (
            <Image
              src={settings.logo.url}
              alt={settings.logo.alternativeText ?? settings.siteName}
              width={settings.logo.width ?? 640}
              height={settings.logo.height ?? 394}
              priority
            />
          )}
        </Link>
      }
      nav={settings.navigation.map((l) => {
        const top = l.url ? (
          <Link
            key={l.label}
            href={l.url}
            className="navlink"
            data-track="nav"
            data-track-location="header"
            aria-current={l.url === current ? "page" : undefined}
          >
            <Roll>{l.label}</Roll>
          </Link>
        ) : undefined;
        if (!l.children?.length) return top;
        return (
          <NavGroup key={l.label} label={l.label} top={top}>
            {l.children.map((c) => (
              <li key={c.url}>
                <Link href={c.url} data-track="nav" data-track-location="header_dropdown" aria-current={c.url === current ? "page" : undefined}>
                  {c.label}
                </Link>
              </li>
            ))}
          </NavGroup>
        );
      })}
      ctas={[
        <LanguageToggle key="lang" />,
        ...settings.headerCtas.map((c) => <Button key={c.label} cta={c} location="header" />),
      ]}
    />
  );
}
