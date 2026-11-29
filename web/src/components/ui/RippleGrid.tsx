"use client";

import { useEffect, useRef } from "react";
import { runCanvas, trackPointer } from "@/lib/canvas";

const SPACING = 20; // px between dots
const SPEED = 240; // px/s the ripple spreads
const CREST = 38; // px: width of each ring of the ripple
const ECHOES = [
  { gap: 85, amp: 0.5 }, // a second, softer ring trailing the first
  { gap: 170, amp: 0.25 }, // and a faint third
];
const GLOW_SECONDS = 1.0; // how long dots keep a faint glow after the rings have passed
const TAIL = SPEED * GLOW_SECONDS;
const LIFE = 5; // seconds a ripple lives, weakening the whole time
const AMBIENT_EVERY = 3400; // ms: a ripple also starts on its own, so the background keeps breathing between slides
const PUSH = 3.2; // px dots are nudged outward as a ring passes, so the ripple looks like it moves the dots
const POINTER_RADIUS = 90;
// Small and soft: faint at rest, a little larger and brighter as a ring passes.
const REST_ALPHA = 0.14;
const PEAK_ALPHA = 0.72;
const REST_RADIUS = 0.65;
const PEAK_RADIUS = 1.9;

/**
 * A fine grid of dots with ripples spreading outward from the centre: each ripple is a leading ring with
 * two softer rings behind it, a faint glow in its wake, and dots nudged outward as the rings pass. One is
 * launched whenever `pulse` changes (the carousel moving), plus a gentle one every few seconds. Dots near
 * the cursor swell slightly. aria-hidden; decorative.
 */
export function RippleGrid({ pulse }: { pulse: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const ripples = useRef<number[]>([]); // start times (ms) of live ripples
  const seen = useRef(pulse);
  const nextAmbient = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const pointer = trackPointer(parent);
    ripples.current.push(performance.now()); // one ripple as the section appears
    nextAmbient.current = performance.now() + AMBIENT_EVERY;

    const stop = runCanvas(canvas, {
      frame(ctx, w, h, t) {
        if (t >= nextAmbient.current) {
          ripples.current.push(t);
          nextAmbient.current = t + AMBIENT_EVERY;
        }
        const ox = w / 2;
        const oy = h / 2;
        const live = ripples.current.filter((t0) => (t - t0) / 1000 < LIFE);
        ripples.current = live;
        const waves = live.map((t0) => {
          const age = (t - t0) / 1000;
          return { front: age * SPEED, amp: Math.pow(1 - age / LIFE, 0.9) };
        });

        const cols = Math.ceil(w / SPACING) + 1;
        const rows = Math.ceil(h / SPACING) + 1;
        const offX = (w - (cols - 1) * SPACING) / 2;
        const offY = (h - (rows - 1) * SPACING) / 2;
        const { x: px, y: py, active } = pointer.state;

        // resting dots are drawn in one batch; dots touched by a ring or the cursor individually
        ctx.fillStyle = `rgba(190, 232, 226, ${REST_ALPHA})`;
        ctx.beginPath();
        const lit: [number, number, number][] = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const x = offX + c * SPACING;
            const y = offY + r * SPACING;
            const dx = x - ox;
            const dy = y - oy;
            const d = Math.hypot(dx, dy);
            let crest = 0;
            let wake = 0;
            for (const wv of waves) {
              const e = d - wv.front;
              let ring = Math.exp(-((e / CREST) ** 2));
              for (const echo of ECHOES) ring += echo.amp * Math.exp(-(((e + echo.gap) / CREST) ** 2));
              crest += ring * wv.amp;
              if (e < 0) wake += 0.1 * Math.exp(e / TAIL) * wv.amp; // kept faint so the rings stand out against it
            }
            let k = crest + wake;
            if (active) {
              const e = Math.hypot(x - px, y - py) / POINTER_RADIUS;
              k += Math.exp(-e * e) * 0.55;
            }
            k = Math.min(1, k);
            if (k < 0.02) {
              ctx.moveTo(x + REST_RADIUS, y);
              ctx.arc(x, y, REST_RADIUS, 0, Math.PI * 2);
            } else {
              const push = (Math.min(1, crest) * PUSH) / (d || 1);
              lit.push([x + dx * push, y + dy * push, k]);
            }
          }
        }
        ctx.fill();
        for (const [x, y, k] of lit) {
          ctx.fillStyle = `rgba(200, 238, 232, ${REST_ALPHA + k * (PEAK_ALPHA - REST_ALPHA)})`;
          ctx.beginPath();
          ctx.arc(x, y, REST_RADIUS + k * (PEAK_RADIUS - REST_RADIUS), 0, Math.PI * 2);
          ctx.fill();
        }
      },
    }, { maxFps: 30 });
    return () => {
      stop();
      pointer.stop();
    };
  }, []);

  // A new ripple whenever the carousel moves (and the ambient timer restarts so they don't pile up).
  useEffect(() => {
    if (seen.current === pulse) return;
    seen.current = pulse;
    const now = performance.now();
    ripples.current.push(now);
    nextAmbient.current = now + AMBIENT_EVERY;
  }, [pulse]);

  return <canvas ref={ref} className="pattern-canvas pattern-canvas--fade" aria-hidden="true" />;
}
