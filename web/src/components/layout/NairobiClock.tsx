"use client";

import { useEffect, useState } from "react";

/** Live local time in Nairobi with a softly pulsing "live" dot. Shows --:-- until mounted (avoids a server/client mismatch). */
export function NairobiClock({ place }: { place: string }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Africa/Nairobi" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="footer__time">
      <i className="footer__time-dot" aria-hidden="true" />
      <span>
        {place} local time <time>{time || "--:--"}</time> EAT
      </span>
    </p>
  );
}
