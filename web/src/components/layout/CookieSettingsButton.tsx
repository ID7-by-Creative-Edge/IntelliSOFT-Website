"use client";

/** Dispatches an event that re-opens the consent banner. Used in the footer. */
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="footer__cookie-btn"
      onClick={() => window.dispatchEvent(new Event("open-consent-settings"))}
    >
      Cookie settings
    </button>
  );
}
