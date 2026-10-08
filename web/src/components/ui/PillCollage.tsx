"use client";

import { useEffect, useId, useRef } from "react";
import { optimizedImageUrl } from "@/lib/image-url";
import type { Media } from "@/types/content";

// Pill shapes in a 400x400 box, each rotated -45deg: [centre x, centre y, width, height]. Scaled about the centre
// (larger = more of the photo shows). The image should be a square crop with its subject in the middle.
const S = 0.9;
const PILLS = ([[120, 95, 230, 92], [165, 225, 220, 82], [300, 150, 240, 92], [310, 300, 230, 88], [80, 240, 110, 78]] as const).map(
  ([cx, cy, w, h]) => ({ cx: 200 + (cx - 200) * S, cy: 200 + (cy - 200) * S, w: w * S, h: h * S }),
);
const DOTS = ([[318, 48, 9], [48, 150, 9], [108, 370, 9]] as const).map(([cx, cy, r]) => ({
  cx: 200 + (cx - 200) * S,
  cy: 200 + (cy - 200) * S,
  r: r * S,
}));
// How far (in drawing units) each shape drifts with the cursor: nearer shapes move more.
const DEPTH = [14, 26, 20, 32, 10, 18, 12, 24];

/**
 * The photo collage as separate pills (one continuous image cut into shapes). Each pill slides in
 * diagonally, one after another with a springy settle, when the section first scrolls into view; the
 * shapes drift at different depths as the cursor moves; and hovering an audience card highlights its
 * pill (see `.audience:has(...)` in globals.css).
 */
export function PillCollage({ image }: { image: Media }) {
  const uid = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  // An SVG <image> cannot use <Image>, so build the URL here: CMS images come through the site's own image route
  // (resized WebP) instead of straight from the CMS, which a visitor's browser may not be able to reach.
  const src = optimizedImageUrl(image.url, 828);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // shapes simply stay put
    el.classList.add("is-armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onLeave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    const area = el.closest(".audience") ?? el; // react to the cursor over the whole row, not only the collage
    area.addEventListener("pointermove", onMove as EventListener);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      area.removeEventListener("pointermove", onMove as EventListener);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const img = (clip: string) => (
    <image href={src} width="400" height="400" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
  );

  return (
    <svg ref={svg} className="collage" viewBox="0 0 400 400" role="img" aria-label={image.alternativeText ?? ""}>
      <defs>
        {PILLS.map((p, i) => (
          <clipPath id={`${uid}-p${i}`} key={`cp${i}`}>
            <rect
              x={p.cx - p.w / 2}
              y={p.cy - p.h / 2}
              width={p.w}
              height={p.h}
              rx={p.h / 2}
              transform={`rotate(-45 ${p.cx} ${p.cy})`}
            />
          </clipPath>
        ))}
        {DOTS.map((d, i) => (
          <clipPath id={`${uid}-d${i}`} key={`cd${i}`}>
            <circle cx={d.cx} cy={d.cy} r={d.r} />
          </clipPath>
        ))}
      </defs>
      {PILLS.map((p, i) => (
        <g
          key={`p${i}`}
          className={`pill pill--${i + 1}`}
          style={{ "--i": i, "--depth": DEPTH[i], transformOrigin: `${p.cx}px ${p.cy}px` } as React.CSSProperties}
        >
          {img(`${uid}-p${i}`)}
        </g>
      ))}
      {DOTS.map((d, i) => (
        <g
          key={`d${i}`}
          className="pill pill--dot"
          style={{ "--i": PILLS.length + i, "--depth": DEPTH[PILLS.length + i], transformOrigin: `${d.cx}px ${d.cy}px` } as React.CSSProperties}
        >
          {img(`${uid}-d${i}`)}
        </g>
      ))}
    </svg>
  );
}
