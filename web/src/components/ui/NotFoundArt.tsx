const TEAL = "#00617d";
const MINT = "#8fc6c0";

/**
 * The big "404": two fours and, for the zero, a ring with a gap at the top and a small mint dot sitting in it, with a
 * "disconnected" mark in the middle. Drawn as SVG so it is crisp at any size; the dot bobs gently (see `.nfart__dot`).
 */
export function NotFoundArt() {
  const cx = 320;
  const cy = 132;
  const r = 90;
  const circumference = 2 * Math.PI * r;
  const gap = 46;
  // A circle's line starts at 3 o'clock and the gap is its last stretch, centred (360 - 180 * gap / circumference)
  // degrees round. Turning the circle by the difference to 12 o'clock (270 degrees) puts the gap at the top.
  const turn = 270 - (360 - (180 * gap) / circumference);
  return (
    <svg className="nfart" viewBox="0 0 640 270" role="img" aria-label="404">
      <text x="112" y="238" textAnchor="middle" fontSize="300" fontWeight="700" fill={TEAL} letterSpacing="-6">
        4
      </text>
      <text x="528" y="238" textAnchor="middle" fontSize="300" fontWeight="700" fill={TEAL} letterSpacing="-6">
        4
      </text>
      {/* the ring: a dashed circle turned so that its gap sits at the top */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={TEAL}
        strokeWidth="34"
        strokeDasharray={`${circumference - gap} ${gap}`}
        transform={`rotate(${turn} ${cx} ${cy})`}
      />
      <circle className="nfart__dot" cx={cx} cy={cy - r} r="15" fill={MINT} />
      {/* the "disconnected" mark */}
      <g stroke={TEAL} strokeWidth="3.6" strokeLinecap="round" fill="none">
        <path d="M284 132h24" />
        <path d="M322 112l-9 40" />
        <path d="M336 112l-9 40" />
        <path d="M338 132h24" />
      </g>
    </svg>
  );
}
