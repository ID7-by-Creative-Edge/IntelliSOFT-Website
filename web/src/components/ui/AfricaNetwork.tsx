"use client";

import { useEffect, useRef } from "react";
import { AFRICA, BOUNDS, CITIES, HQ, MADAGASCAR } from "@/lib/africa";
import { runCanvas, trackPointer } from "@/lib/canvas";

const SPACING = 11; // px between map dots
const ARC_EVERY = 1.7; // seconds between signals leaving Nairobi
const ARC_TIME = 1.5; // seconds a signal takes to reach its city
const RING_TIME = 1.5; // seconds a pulse ring expands
const RING_MAX = 70; // px
const CELL = 32; // px: dots are bucketed in cells this size, so a ring or the cursor only looks at the dots near it
const RING_REACH = 3; // a ring lights dots within this many 16px bands of itself (the glow is nil beyond)

interface Arc {
  to: number;
  t0: number;
  arrived?: boolean;
}
interface Ring {
  x: number;
  y: number;
  t0: number;
  max: number;
}

const inside = (x: number, y: number, poly: [number, number][]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/**
 * A dot-matrix map of Africa with signals travelling in arcs from Nairobi to other cities. Each
 * arrival sends a ring across the map that lights the dots as it passes, and dots near the cursor
 * lift. aria-hidden; decorative. Cities are placeholders (see lib/africa.ts).
 */
export function AfricaNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const pointer = trackPointer(parent);

    let dots = new Float32Array(0);
    let base: HTMLCanvasElement | null = null; // the resting dots, drawn once per resize and copied each frame
    let cellDots: number[][] = []; // dot indexes per cell
    let cols = 0;
    let rows = 0;
    let glow = new Float32Array(0); // how lit each dot is this frame
    const touched: number[] = [];
    let proj: (lon: number, lat: number) => [number, number] = () => [0, 0];
    let hq: [number, number] = [0, 0];
    let cities: [number, number][] = [];
    let arcs: Arc[] = [];
    let rings: Ring[] = [];
    let nextArc = 0.6;
    let nextBeacon = 0;
    let clock = 0;

    const stop = runCanvas(canvas, {
      resize(w, h) {
        const lonSpan = BOUNDS.lonMax - BOUNDS.lonMin;
        const latSpan = BOUNDS.latMax - BOUNDS.latMin;
        const k = Math.min((h * 1.02) / latSpan, (w * 0.9) / lonSpan);
        const ox = w * 0.5 - (lonSpan * k) / 2;
        const oy = h * 0.46 - (latSpan * k) / 2;
        proj = (lon, lat) => [ox + (lon - BOUNDS.lonMin) * k, oy + (BOUNDS.latMax - lat) * k];
        hq = proj(HQ[0], HQ[1]);
        cities = CITIES.map(([lo, la]) => proj(lo, la));

        // sample dots on a grid; keep those inside the outline
        const pts: number[] = [];
        for (let y = oy; y < oy + latSpan * k; y += SPACING) {
          const lat = BOUNDS.latMax - (y - oy) / k;
          for (let x = ox; x < ox + lonSpan * k; x += SPACING) {
            const lon = BOUNDS.lonMin + (x - ox) / k;
            if (inside(lon, lat, AFRICA) || inside(lon, lat, MADAGASCAR)) pts.push(x, y);
          }
        }
        dots = new Float32Array(pts);
        arcs = [];
        rings = [];

        // bucket the dots, and paint the resting ones once
        cols = Math.ceil(w / CELL);
        rows = Math.ceil(h / CELL);
        cellDots = Array.from({ length: cols * rows }, () => []);
        for (let i = 0; i < dots.length; i += 2) {
          const cx = Math.min(cols - 1, Math.max(0, (dots[i] / CELL) | 0));
          const cy = Math.min(rows - 1, Math.max(0, (dots[i + 1] / CELL) | 0));
          cellDots[cy * cols + cx].push(i / 2);
        }
        glow = new Float32Array(dots.length / 2);
        const dpr = canvas.width / w;
        base = document.createElement("canvas");
        base.width = canvas.width;
        base.height = canvas.height;
        const b = base.getContext("2d");
        if (b) {
          b.scale(dpr, dpr);
          b.fillStyle = "rgba(190, 232, 226, 0.27)";
          b.beginPath();
          for (let i = 0; i < dots.length; i += 2) b.rect(dots[i] - 1, dots[i + 1] - 1, 2, 2);
          b.fill();
        }
      },
      frame(ctx, _w, _h, _t, dt) {
        clock += dt;
        const now = clock;

        // schedule events
        if (now >= nextArc) {
          nextArc = now + ARC_EVERY;
          arcs.push({ to: (Math.random() * cities.length) | 0, t0: now });
        }
        if (now >= nextBeacon) {
          nextBeacon = now + 3.4;
          rings.push({ x: hq[0], y: hq[1], t0: now, max: 110 });
        }
        for (const a of arcs) {
          if (!a.arrived && now - a.t0 >= ARC_TIME) {
            a.arrived = true;
            rings.push({ x: cities[a.to][0], y: cities[a.to][1], t0: now, max: RING_MAX });
          }
        }
        arcs = arcs.filter((a) => now - a.t0 < ARC_TIME + 0.8);
        rings = rings.filter((r) => now - r.t0 < RING_TIME);

        const live = rings.map((r) => {
          const p = (now - r.t0) / RING_TIME;
          return { x: r.x, y: r.y, radius: r.max * (1 - Math.pow(1 - p, 2)), amp: 1 - p };
        });
        const { x: px, y: py, active } = pointer.state;

        // dots: the resting ones are a copy of the cached layer; only the dots near a ring or the cursor are worked out
        if (base) ctx.drawImage(base, 0, 0, _w, _h);
        const light = (cx: number, cy: number, reach: number, amount: (x: number, y: number) => number) => {
          const x0 = Math.max(0, ((cx - reach) / CELL) | 0);
          const x1 = Math.min(cols - 1, ((cx + reach) / CELL) | 0);
          const y0 = Math.max(0, ((cy - reach) / CELL) | 0);
          const y1 = Math.min(rows - 1, ((cy + reach) / CELL) | 0);
          for (let gy = y0; gy <= y1; gy++) {
            for (let gx = x0; gx <= x1; gx++) {
              for (const i of cellDots[gy * cols + gx]) {
                const k = amount(dots[i * 2], dots[i * 2 + 1]);
                if (k <= 0) continue;
                if (glow[i] === 0) touched.push(i);
                glow[i] += k;
              }
            }
          }
        };
        for (const r of live) {
          light(r.x, r.y, r.radius + 16 * RING_REACH, (x, y) => {
            const e = (Math.hypot(x - r.x, y - r.y) - r.radius) / 16;
            return Math.abs(e) > RING_REACH ? 0 : Math.exp(-e * e) * r.amp;
          });
        }
        if (active) {
          light(px, py, 70 * 3, (x, y) => {
            const e = Math.hypot(x - px, y - py) / 70;
            return e > 3 ? 0 : Math.exp(-e * e) * 0.6;
          });
        }
        for (const i of touched) {
          const k = Math.min(1, glow[i]);
          glow[i] = 0;
          if (k <= 0.04) continue;
          ctx.fillStyle = `rgba(215, 248, 240, ${0.2 + k * 0.75})`;
          ctx.beginPath();
          ctx.arc(dots[i * 2], dots[i * 2 + 1], 1 + k * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        touched.length = 0;

        // arcs and the signal travelling along each
        for (const a of arcs) {
          const [tx, ty] = cities[a.to];
          const mx = (hq[0] + tx) / 2;
          const my = (hq[1] + ty) / 2;
          const d = Math.hypot(tx - hq[0], ty - hq[1]);
          const cx = mx;
          const cy = my - d * 0.28; // bow upward
          const at = (p: number): [number, number] => {
            const q = 1 - p;
            return [q * q * hq[0] + 2 * q * p * cx + p * p * tx, q * q * hq[1] + 2 * q * p * cy + p * p * ty];
          };
          const age = now - a.t0;
          const p = Math.min(1, age / ARC_TIME);
          const fade = age > ARC_TIME ? 1 - (age - ARC_TIME) / 0.8 : 1;
          // the arc drawn so far
          ctx.strokeStyle = `rgba(190, 240, 228, ${0.3 * fade})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(hq[0], hq[1]);
          for (let s = 1; s <= 24; s++) {
            const [x, y] = at((p * s) / 24);
            ctx.lineTo(x, y);
          }
          ctx.stroke();
          if (p < 1) {
            // the glowing head
            const [hx, hy] = at(p);
            const [bx, by] = at(Math.max(0, p - 0.12));
            ctx.strokeStyle = "rgba(235, 255, 248, 0.9)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(hx, hy);
            ctx.stroke();
            ctx.fillStyle = "rgba(200, 255, 235, 0.2)";
            ctx.beginPath();
            ctx.arc(hx, hy, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#f0fff8";
            ctx.beginPath();
            ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // pulse rings
        ctx.lineWidth = 1;
        for (const r of live) {
          ctx.strokeStyle = `rgba(210, 248, 238, ${0.45 * r.amp})`;
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // city markers; Nairobi is the brightest
        for (const [x, y] of cities) {
          ctx.fillStyle = "rgba(225, 250, 242, 0.7)";
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "rgba(190, 255, 225, 0.25)";
        ctx.beginPath();
        ctx.arc(hq[0], hq[1], 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f4fffb";
        ctx.beginPath();
        ctx.arc(hq[0], hq[1], 3.4, 0, Math.PI * 2);
        ctx.fill();
      },
    }, { maxFps: 30 });
    return () => {
      stop();
      pointer.stop();
    };
  }, []);

  return <canvas ref={ref} className="pattern-canvas" aria-hidden="true" />;
}
