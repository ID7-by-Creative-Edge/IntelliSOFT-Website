import Image from "@/components/ui/SiteImage";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Roll } from "@/components/ui/Roll";
import type { SiteSettings } from "@/types/content";
import { HeaderShell } from "./HeaderShell";

export function SiteHeader({ settings }: { settings: SiteSettings }) {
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
      nav={settings.navigation.map((l) => (
        <Link key={l.label} href={l.url} data-track="nav" data-track-location="header">
          <Roll>{l.label}</Roll>
        </Link>
      ))}
      ctas={settings.headerCtas.map((c) => (
        <Button key={c.label} cta={c} location="header" />
      ))}
    />
  );
}
