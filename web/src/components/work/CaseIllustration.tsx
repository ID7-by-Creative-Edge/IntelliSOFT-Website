import type { IllustrationKind } from "@/types/content";

const TEAL = "#00617d";
const MINT = "#8fc6c0";
const SOFT = "#c9dadd";

/** Short caption printed under each drawing. */
const CAPTION: Record<IllustrationKind, string> = {
  "connected-information": "Connected health information",
  "medical-records": "Centralised health information · Concept",
  registry: "Community health worker registries",
  continuity: "Patient information over time · Concept",
};

/** A thin line, used to suggest text in the little interface drawings. */
function Line({ x, y, w, color = SOFT, width = 3 }: { x: number; y: number; w: number; color?: string; width?: number }) {
  return <line x1={x} y1={y} x2={x + w} y2={y} stroke={color} strokeWidth={width} strokeLinecap="round" />;
}

function Art({ kind }: { kind: IllustrationKind }) {
  switch (kind) {
    case "medical-records":
      return (
        <g>
          <rect x="100" y="14" width="200" height="86" rx="9" fill="#fff" stroke="rgba(0,97,125,.14)" />
          <text x="114" y="34" fontSize="9" fontWeight="500" fill={TEAL}>
            Electronic medical records
          </text>
          <circle cx="284" cy="30" r="3" fill={MINT} />
          {[54, 70, 86].map((y, i) => (
            <g key={y}>
              <circle cx="120" cy={y} r="6" fill={MINT} />
              <Line x={136} y={y} w={[100, 84, 66][i]} color={i === 0 ? TEAL : SOFT} />
              <Line x={236 + [0, -16, -34][i]} y={y} w={[26, 26, 26][i]} color="#e4eef0" />
            </g>
          ))}
        </g>
      );
    case "registry":
      return (
        <g>
          {[88, 168, 248].map((x, i) => (
            <g key={x}>
              <rect x={x} y="20" width="64" height="66" rx="8" fill={i === 1 ? TEAL : "#fff"} stroke={i === 1 ? TEAL : "rgba(0,97,125,.14)"} />
              <circle cx={x + 15} cy="36" r="5" fill={MINT} />
              <circle cx={x + 31} cy="36" r="5" fill={MINT} />
              <Line x={x + 11} y={54} w={40} color={i === 1 ? "#fff" : TEAL} />
              <Line x={x + 11} y={64} w={28} color={i === 1 ? "rgba(255,255,255,.55)" : SOFT} />
              <Line x={x + 11} y={73} w={34} color={i === 1 ? "rgba(255,255,255,.55)" : SOFT} />
            </g>
          ))}
        </g>
      );
    case "continuity":
      return (
        <g>
          <rect x="96" y="16" width="208" height="68" rx="9" fill={TEAL} />
          <circle cx="124" cy="42" r="12" fill={MINT} />
          <Line x={112} y={64} w={26} color="#fff" width={3.5} />
          <text x="164" y="36" fontSize="9" fontWeight="500" fill="#fff">
            Continuity of care
          </text>
          <line x1="170" y1="56" x2="204" y2="56" stroke={MINT} strokeWidth="1.5" />
          <line x1="212" y1="56" x2="246" y2="56" stroke={MINT} strokeWidth="1.5" />
          <circle cx="166" cy="56" r="4" fill={MINT} />
          <circle cx="208" cy="56" r="4" fill={MINT} />
          <circle cx="250" cy="56" r="5" fill="#fff" />
        </g>
      );
    default: // connected-information
      return (
        <g>
          <rect x="80" y="22" width="84" height="66" rx="8" fill="#fff" stroke="rgba(0,97,125,.14)" />
          <circle cx="98" cy="42" r="8" fill={MINT} />
          <Line x={90} y={62} w={42} color={TEAL} />
          <Line x={90} y={73} w={28} color={SOFT} />
          <path d="M176 55h22M180 51l-5 4 5 4M194 51l5 4-5 4" stroke={TEAL} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="210" y="16" width="112" height="78" rx="8" fill={TEAL} />
          <text x="224" y="40" fontSize="10" fontWeight="500" fill="#fff">
            Immunisation
          </text>
          <Line x={224} y={54} w={70} color="#fff" width={2.6} />
          <Line x={224} y={65} w={46} color="rgba(255,255,255,.5)" width={2.6} />
        </g>
      );
  }
}

/**
 * The small drawn graphics on case-study cards (a simple interface mock-up and a caption). They are code, not images:
 * sharp at any size, tiny, in the brand colours, and chosen per project in the CMS.
 */
export function CaseIllustration({ kind = "connected-information", caption }: { kind?: IllustrationKind; caption?: string }) {
  const label = caption ?? CAPTION[kind];
  return (
    <svg className="cill" viewBox="0 0 400 150" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
      <g className="cill__art">
        <Art kind={kind} />
        <text x="200" y="124" textAnchor="middle" fontSize="7.5" letterSpacing="0.9" fill={TEAL} opacity="0.85">
          {label.toUpperCase()}
        </text>
      </g>
    </svg>
  );
}
