"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Cal?: any;
  }
}

const NAMESPACE = "book-a-demo";

/** The Cal.com widget, loaded via their embed script (not a plain iframe) so cssVarsPerTheme can set
    the coral accent (every filled button on the site is coral, never teal, see 18-accent.css) on the
    selected date, the selected time slot and the confirm button. */
export function CalBooking({ calLink }: { calLink: string }) {
  useEffect(() => {
    (function (C: any, A: string, L: string) {
      const p = (a: any, ar: unknown) => a.q.push(ar);
      const d = C.document;
      C.Cal =
        C.Cal ||
        function (...ar: unknown[]) {
          const cal = C.Cal;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api: any = (...args: unknown[]) => p(api, args);
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else {
              p(cal, ar);
            }
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    window.Cal!("init", NAMESPACE, { origin: "https://cal.com" });

    window.Cal!.ns[NAMESPACE]("inline", {
      elementOrSelector: "#cal-booking-inline",
      calLink,
      config: { layout: "month_view", theme: "light" },
    });

    window.Cal!.ns[NAMESPACE]("ui", {
      theme: "light",
      cssVarsPerTheme: {
        light: { "cal-brand": "#e8663f" },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, [calLink]);

  return <div id="cal-booking-inline" className="booking" role="group" aria-label="Schedule a demo with IntelliSOFT" />;
}
