import type { SolutionIconName } from "@/types/content";

/** Thin line icons for the Solutions page. Code, not images: sharp at any size and tiny. */
const PATHS: Record<SolutionIconName, React.ReactNode> = {
  home: (
    <>
      <path d="M4 11.2 12 4l8 7.2V20H4Z" />
      <path d="M9.5 20v-5.5h5V20" />
    </>
  ),
  facility: (
    <>
      <rect x="4.5" y="3.5" width="10" height="17" rx="1.6" />
      <path d="M14.5 9.5h3.7a1.3 1.3 0 0 1 1.3 1.3v8.4a1.3 1.3 0 0 1-1.3 1.3h-3.7" />
      <path d="M9.5 7v4M7.5 9h4M9.5 20.5v-3.5" />
    </>
  ),
  network: (
    <>
      <rect x="9" y="3" width="6" height="5" rx="1" />
      <rect x="3" y="16" width="6" height="5" rx="1" />
      <rect x="15" y="16" width="6" height="5" rx="1" />
      <path d="M12 8v4M6 16v-4h12v4" />
    </>
  ),
  trend: (
    <>
      <path d="M3.5 12.5 8 8l3.5 3 5-5.5M3.5 20.5v-3M8 20.5v-5M12.5 20.5v-6.5M17 20.5v-8M21 20.5v-10" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.8 5.8v5.6c0 4.3 3 7.4 7.2 9.1 4.2-1.7 7.2-4.8 7.2-9.1V5.8Z" />
      <path d="m8.8 12 2.4 2.4 4.2-4.6" />
    </>
  ),
  bank: <path d="M3 9.5 12 4l9 5.5M5 9.5V18M9.5 9.5V18M14.5 9.5V18M19 9.5V18M3 20.5h18M3.5 9.5h17" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
    </>
  ),
  pulse: <path d="M3 12.5h4l2.5-6 4 11 2.5-5h5" />,
  hospital: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.8" />
      <path d="M12 7v6M9 10h6M10 20.5v-3.5h4v3.5" />
    </>
  ),
};

export function SolutionIcon({ name, size = 24 }: { name: SolutionIconName; size?: number }) {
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
