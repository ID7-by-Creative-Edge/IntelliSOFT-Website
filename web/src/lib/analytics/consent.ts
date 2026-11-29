"use client";

export type ConsentChoice = { analytics: boolean; marketing: boolean };

const KEY = "is_consent_v1";

/** Fired to reopen the consent banner (e.g. the footer's "Cookie settings" button). */
export const OPEN_CONSENT_EVENT = "open-consent-settings";
export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));

export function getStoredConsent(): ConsentChoice | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ConsentChoice) : null;
  } catch {
    return null;
  }
}

/** Pushes a Consent Mode v2 update to the dataLayer (same format as gtag()). */
export function applyConsent(choice: ConsentChoice, persist = true) {
  window.dataLayer = window.dataLayer || [];
  const granted = (v: boolean) => (v ? "granted" : "denied");
  // GTM only recognises consent commands pushed as an `arguments` object.
  (function gtag(..._args: unknown[]) {
    window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
  })("consent", "update", {
    analytics_storage: granted(choice.analytics),
    ad_storage: granted(choice.marketing),
    ad_user_data: granted(choice.marketing),
    ad_personalization: granted(choice.marketing),
  });
  if (persist) {
    try {
      localStorage.setItem(KEY, JSON.stringify(choice));
    } catch {
      /* storage unavailable: choice applies to this page view only */
    }
  }
}
