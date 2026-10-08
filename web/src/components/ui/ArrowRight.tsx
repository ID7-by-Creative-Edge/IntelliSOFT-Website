/** The right-pointing arrow used on buttons and links. It slides a little on hover (see `.arrow-r` in globals.css). */
export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg className="arrow-r" width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
