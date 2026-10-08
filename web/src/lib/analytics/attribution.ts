"use client";

/**
 * First-party attribution capture: UTMs, ad click IDs, landing page and referrer.
 * Stored in two cookies (first touch is never overwritten, last touch is) so the
 * lead form can forward them to the mailbox/CRM.
 */

const CLICK_IDS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid", "ttclid", "li_fat_id"] as const;
const UTMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

export type AttributionTouch = Partial<Record<(typeof UTMS)[number] | (typeof CLICK_IDS)[number], string>> & {
  landing_page?: string;
  referrer?: string;
  captured_at?: string;
};

export interface Attribution {
  first?: AttributionTouch;
  last?: AttributionTouch;
}

const FIRST = "is_attr_first";
const LAST = "is_attr_last";
const MAX_AGE = 60 * 60 * 24 * 90; // 90 days

function readCookie(name: string): AttributionTouch | undefined {
  const match = document.cookie.split("; ").find((c) => c.startsWith(name + "="));
  if (!match) return undefined;
  try {
    return JSON.parse(decodeURIComponent(match.slice(name.length + 1)));
  } catch {
    return undefined;
  }
}

function writeCookie(name: string, value: AttributionTouch) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

/** Call once per page load. Only writes when the visit carries campaign data or no first touch exists. */
export function captureAttribution() {
  const params = new URLSearchParams(location.search);
  const touch: AttributionTouch = {};
  for (const key of [...UTMS, ...CLICK_IDS]) {
    const v = params.get(key);
    if (v) touch[key] = v.slice(0, 200);
  }
  const externalReferrer =
    document.referrer && new URL(document.referrer).hostname !== location.hostname ? document.referrer : undefined;
  const hasCampaign = Object.keys(touch).length > 0;

  const base: AttributionTouch = {
    ...touch,
    landing_page: location.pathname,
    referrer: externalReferrer,
    captured_at: new Date().toISOString(),
  };

  if (!readCookie(FIRST)) writeCookie(FIRST, base);
  if (hasCampaign || externalReferrer) writeCookie(LAST, base);
}

export function getAttribution(): Attribution {
  return { first: readCookie(FIRST), last: readCookie(LAST) ?? readCookie(FIRST) };
}
