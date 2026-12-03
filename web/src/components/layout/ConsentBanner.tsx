"use client";

import { useEffect, useState } from "react";
import { captureAttribution } from "@/lib/analytics/attribution";
import { applyConsent, getStoredConsent, OPEN_CONSENT_EVENT } from "@/lib/analytics/consent";
import { track } from "@/lib/analytics/track";

const HAS_ANALYTICS = !!(process.env.NEXT_PUBLIC_GTM_ID || process.env.NEXT_PUBLIC_GA4_ID);

type ConsentPanel = "main" | "prefs";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [panel, setPanel] = useState<ConsentPanel>("main");
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [floatVisible, setFloatVisible] = useState(false);

  const openBanner = () => {
    setPanel("main");
    setVisible(true);
    setFloatVisible(false);
  };

  useEffect(() => {
    const hasStored = getStoredConsent() !== null;
    if (!hasStored) setVisible(true);
    if (hasStored) setFloatVisible(true);
    window.addEventListener(OPEN_CONSENT_EVENT, openBanner);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, openBanner);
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
      {/* Floating icon, shown after dismissal */}
      {floatVisible && (
        <button type="button" className="consent-float" aria-label="Cookie settings" onClick={openBanner}>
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
              <div className="consent-card__pref-actions">
                <button type="button" className="consent-card__accept" onClick={() => dismiss(true, false)}>
                  Accept all cookies
                </button>
                <button type="button" className="consent-card__reject" onClick={() => dismiss(false, false)}>
                  Reject all
                </button>
              </div>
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
