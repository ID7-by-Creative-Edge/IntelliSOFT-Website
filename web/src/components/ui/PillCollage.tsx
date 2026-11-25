"use client";

import { useEffect, useId, useRef } from "react";
import { optimizedImageUrl } from "@/lib/image-url";
import type { Media } from "@/types/content";

// The shapes from the design (Figma "Union", a 802x838 frame): five capsules of one thickness, all at the same angle,
// plus three small discs. [centre x, centre y, length]
const W = 802;
const H = 838;
const THICK = 185;
const ANGLE = -37;
const PILLS = [[257, 178, 476], [336, 357, 794], [589, 405, 428], [581, 647, 512], [294, 628, 302]] as const;
const DOTS = [[733, 183], [87, 375], [325, 779]] as const;
const DOT_R = 23.5;
// The photo is as tall as the frame and shifted left so the two people at the laptop fall inside the pills.
// width/W ≈ 1.70 (was 1.86) — zoomed out slightly; x keeps the same visual centre.
const PHOTO = { x: -549, y: 0, width: 1360, height: H };
// How far (in drawing units) each shape drifts with the cursor: nearer shapes move more.
const DEPTH = [28, 52, 40, 64, 20, 36, 24, 48];

/**
 * The photo collage as separate pills (one continuous image cut into shapes). Each pill slides in
 * diagonally, one after another with a springy settle, when the section first scrolls into view; the
 * shapes drift at different depths as the cursor moves over the image (the audience cards do not affect it).
 */
export function PillCollage({ image }: { image: Media }) {
  const uid = useId().replace(/:/g, "");
  const svg = useRef<SVGSVGElement>(null);
  // An SVG <image> cannot use <Image>, so build the URL here: CMS images come through the site's own image route
  // (resized WebP) instead of straight from the CMS, which a visitor's browser may not be able to reach.
  const src = optimizedImageUrl(image.url, 1920);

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
    el.addEventListener("pointermove", onMove as EventListener);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", onMove as EventListener);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const img = (clip: string) => (
    <image href={src} {...PHOTO} preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
  );

  return (
    <svg ref={svg} className="collage" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={image.alternativeText ?? ""}>
      <defs>
        {PILLS.map(([cx, cy, length], i) => (
          <clipPath id={`${uid}-p${i}`} key={`cp${i}`}>
            <rect
              x={cx - length / 2}
              y={cy - THICK / 2}
              width={length}
              height={THICK}
              rx={THICK / 2}
              transform={`rotate(${ANGLE} ${cx} ${cy})`}
            />
          </clipPath>
        ))}
        {DOTS.map((d, i) => (
          <clipPath id={`${uid}-d${i}`} key={`cd${i}`}>
            <circle cx={d[0]} cy={d[1]} r={DOT_R} />
          </clipPath>
        ))}
      </defs>
      {PILLS.map((p, i) => (
        <g
          key={`p${i}`}
          className={`pill pill--${i + 1}`}
          style={{ "--i": i, "--depth": DEPTH[i], transformOrigin: `${p[0]}px ${p[1]}px` } as React.CSSProperties}
        >
          {img(`${uid}-p${i}`)}
        </g>
      ))}
      {DOTS.map((d, i) => (
        <g
          key={`d${i}`}
          className="pill pill--dot"
          style={{ "--i": PILLS.length + i, "--depth": DEPTH[PILLS.length + i], transformOrigin: `${d[0]}px ${d[1]}px` } as React.CSSProperties}
        >
          {img(`${uid}-d${i}`)}
        </g>
      ))}
    </svg>
  );
}
