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

      {/* Bottom strip */}
      {visible && (
        <div className="consent-strip" role="region" aria-label="Cookie consent">
          {panel === "main" && (
            <div className="consent-strip__row">
              <div className="consent-strip__copy">
                <span className="consent-strip__icon">🍪</span>
                <div>
                  <strong className="consent-strip__title">Your privacy, <em>your choice.</em></strong>
                  <p className="consent-strip__text">
                    We use cookies to understand how our site is used and improve your experience.
                    Read our{" "}
                    <a href="/privacy-policy" className="consent-strip__link">Privacy Policy</a>{" "}
                    for details.
                  </p>
                </div>
              </div>
              <div className="consent-strip__actions">
                <button type="button" className="consent-strip__accept" onClick={() => dismiss(true, false)}>
                  Accept all cookies
                </button>
                <button type="button" className="consent-strip__reject" onClick={() => dismiss(false, false)}>
                  Reject all
                </button>
                <button type="button" className="consent-strip__manage" onClick={() => setPanel("prefs")}>
                  Manage preferences
                </button>
              </div>
            </div>
          )}

          {panel === "prefs" && (
            <div className="consent-strip__row">
              <div className="consent-strip__toggles">
                <span className="consent-strip__tog-item consent-strip__tog-item--locked">
                  <span className="consent-strip__tog consent-strip__tog--on" aria-hidden="true">
                    <span className="consent-strip__tog-track" />
                    <span className="consent-strip__tog-thumb" />
                  </span>
                  Essential
                  <span className="consent-strip__badge">Always on</span>
                </span>
                <label className="consent-strip__tog-item">
                  <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
                  <span className="consent-strip__tog">
                    <span className="consent-strip__tog-track" />
                    <span className="consent-strip__tog-thumb" />
                  </span>
                  Analytics
                </label>
                <label className="consent-strip__tog-item">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
                  <span className="consent-strip__tog">
                    <span className="consent-strip__tog-track" />
                    <span className="consent-strip__tog-thumb" />
                  </span>
                  Marketing
                </label>
              </div>
              <div className="consent-strip__actions">
                <button type="button" className="consent-strip__accept" onClick={() => dismiss(analytics, marketing)}>
                  Save choices
                </button>
                <button type="button" className="consent-strip__reject" onClick={() => dismiss(false, false)}>
                  Reject all
                </button>
                <button type="button" className="consent-strip__back" onClick={() => setPanel("main")}>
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
