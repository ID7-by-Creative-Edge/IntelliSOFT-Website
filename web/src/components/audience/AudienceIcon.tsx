import type { AudienceIconName } from "@/types/content";

/** The thin line drawings on the help cards, drawn to match the designs. Code, not images: sharp and tiny. */
const PATHS: Record<AudienceIconName, React.ReactNode> = {
  // two overlapping sheets
  documents: (
    <>
      <path d="M9 7.5V5.2A1.7 1.7 0 0 1 10.7 3.5h5.9L21 7.9v10.9a1.7 1.7 0 0 1-1.7 1.7H17" />
      <path d="M16.6 3.5v4.4H21" />
      <path d="M3 9.2a1.7 1.7 0 0 1 1.7-1.7h6.6l3.7 3.7v9.6a1.7 1.7 0 0 1-1.7 1.7H4.7A1.7 1.7 0 0 1 3 20.8Z" />
      <path d="M11 7.5v3.7h3.7" />
    </>
  ),
  // two small boxes joined by an elbow
  workflow: (
    <>
      <rect x="3.5" y="3.5" width="7" height="6" rx="1.6" />
      <rect x="13.5" y="14.5" width="7" height="6" rx="1.6" />
      <path d="M10.5 6.5h2.2a1.8 1.8 0 0 1 1.8 1.8v6.2M7 9.5v3.2a1.8 1.8 0 0 0 1.8 1.8h4.7" />
    </>
  ),
  // one box over two, joined as a tree
  network: (
    <>
      <rect x="8.5" y="3" width="7" height="5.5" rx="1.5" />
      <rect x="3" y="15.5" width="6" height="5.5" rx="1.5" />
      <rect x="15" y="15.5" width="6" height="5.5" rx="1.5" />
      <path d="M12 8.5v3.5M6 15.5V12h12v3.5" />
    </>
  ),
  // a line with a dot at each end of two rows
  sliders: (
    <>
      <circle cx="5" cy="7" r="2" />
      <circle cx="19" cy="17" r="2" />
      <path d="M7 7h13M17 17H4" />
    </>
  ),
  // two points swapping information
  exchange: (
    <>
      <circle cx="6" cy="5.5" r="2.3" />
      <circle cx="18" cy="18.5" r="2.3" />
      <path d="M8.3 5.5H13a3.5 3.5 0 0 1 3.5 3.5v2.5M14.4 9.6l2.1 2.4 2.1-2.4" />
      <path d="M15.7 18.5H11A3.5 3.5 0 0 1 7.5 15v-2.5M9.6 14.4 7.5 12l-2.1 2.4" />
    </>
  ),
  // a checklist on a clipboard
  clipboard: (
    <>
      <rect x="4.5" y="4.5" width="15" height="17" rx="2.2" />
      <path d="M9 4.5V3.2h6v1.3M9 11h1.2M12 11h3.5M9 15h1.2M12 15h3.5" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V8M16 16v-6" />
    </>
  ),
  // concentric rings
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.8" />
      <circle cx="12" cy="12" r="1.2" />
    </>
  ),
  // a building with columns
  bank: (
    <>
      <path d="M3 9.5 12 4l9 5.5M5 9.5V18M9.5 9.5V18M14.5 9.5V18M19 9.5V18M3 20.5h18M3.5 9.5h17" />
    </>
  ),
};

export function AudienceIcon({ name, size = 24 }: { name: AudienceIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
