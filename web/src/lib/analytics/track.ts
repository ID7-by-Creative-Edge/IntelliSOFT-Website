"use client";

import { getAttribution } from "./attribution";
import type { EventMap, EventName } from "./events";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function newEventId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/** The only function the app uses to send analytics. Everything goes through GTM's dataLayer. */
export function track<E extends EventName>(event: E, params: EventMap[E]) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const attribution = getAttribution();
  window.dataLayer.push({
    event,
    ...params,
    utm_source: attribution.last?.utm_source,
    utm_medium: attribution.last?.utm_medium,
    utm_campaign: attribution.last?.utm_campaign,
  });
}
