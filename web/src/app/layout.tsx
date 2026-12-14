import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AnalyticsRoot } from "@/components/layout/AnalyticsRoot";
import { BackToTop } from "@/components/layout/BackToTop";
// import { GoogleTranslate } from "@/components/layout/GoogleTranslate"; // disabled: Google's widget service is retired, see docs/ARCHITECTURE.md §i18n
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { GoogleAnalytics, GoogleTagManager, GoogleTagManagerNoScript } from "@/lib/analytics/gtm";
import { INDEXING_ALLOWED, SITE_URL } from "@/lib/seo/metadata";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "IntelliSOFT Consulting", template: "%s" },
  robots: INDEXING_ALLOWED ? undefined : { index: false, follow: false }, // see INDEXING_ALLOWED
};

export const viewport: Viewport = { themeColor: "#0b3a45", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <GoogleTagManagerNoScript />
        {/* <GoogleTranslate /> disabled: Google's widget service is retired, see docs/ARCHITECTURE.md §i18n */}
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
        <SmoothScroll />
        <PageTransition />
        <BackToTop />
        <AnalyticsRoot />
        <GoogleTagManager />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
