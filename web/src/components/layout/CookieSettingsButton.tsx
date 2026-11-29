"use client";

import { openConsentSettings } from "@/lib/analytics/consent";

/** Reopens the consent banner. Used in the footer. */
export function CookieSettingsButton() {
  return (
    <button type="button" className="footer__cookie-btn" onClick={openConsentSettings}>
      Cookie settings
    </button>
  );
}
