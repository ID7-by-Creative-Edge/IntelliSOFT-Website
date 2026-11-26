"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution } from "@/lib/analytics/attribution";
import { applyConsent, getStoredConsent } from "@/lib/analytics/consent";
import { track } from "@/lib/analytics/track";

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

const HAS_ANALYTICS = !!(process.env.NEXT_PUBLIC_GTM_ID || process.env.NEXT_PUBLIC_GA4_ID);

type ConsentPanel = "main" | "prefs";

function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [panel, setPanel] = useState<ConsentPanel>("main");
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [floatVisible, setFloatVisible] = useState(false);

  useEffect(() => {
    const hasStored = getStoredConsent() !== null;
    if (!hasStored) setVisible(true);
    if (hasStored) setFloatVisible(true);
    const handler = () => { setPanel("main"); setVisible(true); setFloatVisible(false); };
    window.addEventListener("open-consent-settings", handler);
    return () => window.removeEventListener("open-consent-settings", handler);
  }, []);

  if (!HAS_ANALYTICS) return null;

  const dismiss = (analyticsChoice: boolean, marketingChoice: boolean) => {
    applyConsent({ analytics: analyticsChoice, marketing: marketingChoice });
    if (analyticsChoice) captureAttribution();
    track("consent_update", { analytics: analyticsChoice, marketing: marketingChoice });
    setVisible(false);
    setFloatVisible(true);
  };

  return (
    <>
      {/* Floating icon — shown after dismissal */}
      {floatVisible && (
        <button
          type="button"
          className="consent-float"
          aria-label="Cookie settings"
          onClick={() => { setPanel("main"); setVisible(true); setFloatVisible(false); }}
        >
          🍪
        </button>
      )}

      {/* Backdrop + Card */}
      {visible && (
        <div
          className="consent-backdrop"
          aria-hidden="true"
          style={{ backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)" }}
        />
      )}
      {visible && (
        <div className="consent-card" role="region" aria-label="Cookie consent">
          {/* Teal header */}
          <div className="consent-card__head">
            <span className="consent-card__icon">🍪</span>
            <div>
              <strong className="consent-card__title">Your privacy, <em>your choice.</em></strong>
              <span className="consent-card__sub">IntelliSOFT · Cookie Policy</span>
            </div>
          </div>

          {/* Main panel */}
          {panel === "main" && (
            <div className="consent-card__body">
              <p className="consent-card__copy">
                We use cookies to understand how our site is used and improve your experience.
                Read our{" "}
                <a href="/privacy-policy" className="consent-card__link">Privacy Policy</a>{" "}
                for details.
              </p>
              <button type="button" className="consent-card__accept" onClick={() => dismiss(true, false)}>
                Accept all cookies
              </button>
              <button type="button" className="consent-card__manage" onClick={() => setPanel("prefs")}>
                Manage preferences
              </button>
            </div>
          )}

          {/* Prefs panel */}
          {panel === "prefs" && (
            <div className="consent-card__body">
              <p className="consent-card__pref-head">Preferences</p>
              <p className="consent-card__pref-sub">Essential cookies keep the site working and cannot be disabled.</p>
              <ul className="consent-card__pref-list">
                <li className="consent-card__pref-row">
                  <div>
                    <strong className="consent-card__pref-label">Essential</strong>
                    <span className="consent-card__pref-desc">Site functionality &amp; security</span>
                  </div>
                  <span className="consent-card__badge">Always on</span>
                </li>
                <li className="consent-card__pref-row">
                  <div>
                    <strong className="consent-card__pref-label">Analytics</strong>
                    <span className="consent-card__pref-desc">Helps us understand site usage</span>
                  </div>
                  <label className="consent-card__tog">
                    <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
                    <span className="consent-card__tog-track" />
                    <span className="consent-card__tog-thumb" />
                  </label>
                </li>
                <li className="consent-card__pref-row">
                  <div>
                    <strong className="consent-card__pref-label">Marketing</strong>
                    <span className="consent-card__pref-desc">Personalised outreach and ads</span>
                  </div>
                  <label className="consent-card__tog">
                    <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
                    <span className="consent-card__tog-track" />
                    <span className="consent-card__tog-thumb" />
                  </label>
                </li>
              </ul>
              <div className="consent-card__pref-actions">
                <button type="button" className="consent-card__accept" onClick={() => dismiss(analytics, marketing)}>
                  Save choices
                </button>
                <button type="button" className="consent-card__reject" onClick={() => dismiss(false, false)}>
                  Reject all
                </button>
                <button type="button" className="consent-card__back" onClick={() => setPanel("main")}>
                  Back
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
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
