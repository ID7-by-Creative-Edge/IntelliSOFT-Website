/** A diagonal arrow (up and to the right): "this opens something". Used inside round link buttons, where two copies swap on hover. */
export function ArrowUpRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M5 13 13 5M6.5 5H13v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
