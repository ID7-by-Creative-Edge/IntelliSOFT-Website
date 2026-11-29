"use client";

import { Suspense, useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution } from "@/lib/analytics/attribution";
import { getStoredConsent } from "@/lib/analytics/consent";
import { track } from "@/lib/analytics/track";
import { ConsentBanner } from "./ConsentBanner";

/** SPA page views. GA4 config tag in GTM must have automatic page_view disabled. */
function PageViews() {
  const pathname = usePathname();
  useEffect(() => {
    // is_attr_first must only be written after the user has accepted analytics consent.
    if (getStoredConsent()?.analytics) captureAttribution();
    track("page_view", {
      page_path: pathname,
      page_title: document.title,
      page_type: pathname === "/" ? "home" : "page",
    });
  }, [pathname]);
  return null;
}

/** One delegated listener for CTAs, nav, outbound links and downloads (no per-component onClick). */
function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track], a[href]");
      if (!el) return;
      const text = (el.querySelector(".roll__a")?.textContent ?? el.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
      const kind = el.dataset.track;
      const location = el.dataset.trackLocation ?? "page";
      const href = el instanceof HTMLAnchorElement ? el.href : undefined;

      if (kind === "cta") {
        track("cta_click", { cta_id: el.dataset.trackId ?? text, cta_text: text, location, destination: href });
      } else if (kind === "nav") {
        track("nav_click", { link_text: text, location, destination: href });
      } else if (kind === "case-study") {
        track("case_study_click", { slug: el.dataset.trackId ?? "" });
      }

      if (href) {
        const url = new URL(href);
        if (url.origin !== window.location.origin && /^https?:$/.test(url.protocol)) {
          track("outbound_click", { url: href, link_text: text });
        } else if (/\.(pdf|docx?|xlsx?|pptx?|zip|csv)$/i.test(url.pathname)) {
          track("download", { url: href, file_name: url.pathname.split("/").pop() ?? "" });
        }
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}

export function AnalyticsRoot() {
  return (
    <>
      <Suspense fallback={null}>
        <PageViews />
      </Suspense>
      <ClickTracking />
      <ConsentBanner />
    </>
  );
}
