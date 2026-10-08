import type { IconName } from "@/types/content";

const PATHS: Record<IconName, React.ReactNode> = {
  hospital: (
    <>
      <path pathLength="1" d="M4 21V7a2 2 0 0 1 2-2h4v16M10 21V3h8a2 2 0 0 1 2 2v16M2 21h20" />
      <path pathLength="1" d="M14 8v6M11 11h6" />
    </>
  ),
  globe: (
    <>
      <circle pathLength="1" cx="12" cy="12" r="9.5" />
      <path pathLength="1" d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19" />
    </>
  ),
  records: (
    <>
      <path pathLength="1" d="M9 3c-3 0-5 2-5 5 0 2 1 3 1 5s-1 3-1 5 1 3 3 3c1.5 0 3-1 3-3V6c0-1.700-1-3-1-3z" />
      <path pathLength="1" d="M13 8h5M13 12h5M13 16h5M18 6v12" />
    </>
  ),
  handshake: (
    <>
      <path pathLength="1" d="M2 11l5-4 4 1 3-2 3 2 5 3-3 6-4 1-3 2-3-2-4 0z" />
      <path pathLength="1" d="M8 14l3 3M11 12l3 3" />
    </>
  ),
  ai: (
    <>
      <rect pathLength="1" x="6" y="3" width="12" height="9" rx="1.500" />
      <path pathLength="1" d="M9 8h6M12 5v6M9 3V1M15 3V1M6 6H4M6 9H4M18 6h2M18 9h2" />
      <rect pathLength="1" x="3" y="14" width="18" height="8" rx="1.500" />
      <path pathLength="1" d="M12 16v4M10 18h4" />
    </>
  ),
};

export function Icon({ name, size = 32 }: { name: IconName; size?: number }) {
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
