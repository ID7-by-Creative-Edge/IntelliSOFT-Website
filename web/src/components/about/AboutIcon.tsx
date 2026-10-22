import type { AboutIconName } from "@/types/content";

/** Thin line icons for the About page (values, mission and vision, portrait placeholders). */
const PATHS = {
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.4 12.2 2.4 2.4 4.8-5" />
    </>
  ),
  plus: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 20v-7M12 13c0-3 2-5 5.5-5 0 3-2 5-5.5 5ZM12 15c0-2.4-1.6-4-4.6-4 0 2.4 1.6 4 4.6 4ZM8 20h8" />
    </>
  ),
  stethoscope: (
    <>
      <circle cx="6.5" cy="5.5" r="2.2" />
      <circle cx="17.5" cy="17.5" r="2.2" />
      <path d="M6.5 7.7v3.3a4.5 4.5 0 0 0 4.5 4.5h4.3M9 11.5l5.5-3" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 5.2a3.2 3.2 0 0 1 0 5.6M18 14.3c1.8.8 3 2.6 3 4.7" />
    </>
  ),
  refresh: (
    <>
      <path d="M19.5 12a7.5 7.5 0 0 1-13 5M4.5 12a7.5 7.5 0 0 1 13-5" />
      <path d="M17.5 3v4.2h-4.2M6.5 21v-4.2h4.2" />
    </>
  ),
  // a heart with a pulse line (mission)
  pulse: (
    <>
      <path d="M12 20.5C6 16.5 3 13.2 3 9.5A4.5 4.5 0 0 1 7.5 5c1.8 0 3.5 1 4.5 2.6C13 6 14.7 5 16.5 5A4.5 4.5 0 0 1 21 9.5c0 3.7-3 7-9 11Z" />
      <path d="M6.5 11.5h3l1.5-2.5 2.5 5 1.5-2.5h2.5" />
    </>
  ),
  // an eye inside a frame (vision)
  vision: (
    <>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
      <path d="M7.5 12s1.8-3 4.5-3 4.5 3 4.5 3-1.8 3-4.5 3-4.5-3-4.5-3Z" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </>
  ),
};

export type AboutIconKey = AboutIconName | "pulse" | "vision" | "user";

export function AboutIcon({ name, size = 24 }: { name: AboutIconKey; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
