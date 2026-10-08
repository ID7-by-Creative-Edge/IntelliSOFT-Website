"use client";

import { useState } from "react";
import { Roll } from "@/components/ui/Roll";

/**
 * Map of the office. Google Maps only loads after the visitor asks for it: the embed sets third-party cookies,
 * so it stays behind a click (the usual approach for EU visitors) and the page is fast until then.
 * The placeholder is a quiet street-grid drawing with a pulsing pin.
 */
export function ContactMap({ query, label }: { query: string; label: string }) {
  const [loaded, setLoaded] = useState(false);
  const search = encodeURIComponent(query);

  return (
    <div className="cmap">
      {loaded ? (
        <iframe
          className="cmap__frame"
          title={label}
          src={`https://www.google.com/maps?q=${search}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="cmap__idle">
          <svg className="cmap__streets" viewBox="0 0 600 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeLinecap="round">
              <path d="M-20 70 L 620 150" strokeWidth="9" />
              <path d="M-20 210 C 150 180, 330 240, 620 190" strokeWidth="6" />
              <path d="M130 -10 L 190 260" strokeWidth="7" />
              <path d="M360 -10 C 380 80, 340 170, 400 260" strokeWidth="7" />
              <path d="M520 -10 L 480 260" strokeWidth="5" />
              <path d="M-20 20 L 300 40 L 620 30" strokeWidth="4" />
              <path d="M60 110 L 60 260 M250 90 L 280 250 M440 130 L 600 250" strokeWidth="3" />
            </g>
          </svg>
          <span className="cmap__pin" aria-hidden="true">
            <svg width="34" height="44" viewBox="0 0 34 44" fill="none">
              <path d="M17 43C17 43 32 27.5 32 16.5 32 8 25.3 1.5 17 1.5S2 8 2 16.5C2 27.5 17 43 17 43Z" fill="#0f7a96" />
              <circle cx="17" cy="16.5" r="5.5" fill="#fff" />
            </svg>
          </span>
          <div className="cmap__actions">
            <button
              type="button"
              className="btn btn--navy"
              onClick={() => setLoaded(true)}
              data-track="cta"
              data-track-id="contact_map_load"
              data-track-location="contact"
            >
              <Roll>Load interactive map</Roll>
            </button>
            <a
              className="cmap__open"
              href={`https://www.google.com/maps/search/?api=1&query=${search}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
