"use client";

import { useEffect, useRef } from "react";
import { runCanvas, trackPointer } from "@/lib/canvas";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  flash: number; // 0..1, brightness boost after a signal arrives
}
interface Signal {
  a: number;
  b: number;
  p: number; // 0..1 progress along the edge
  speed: number; // edges per second
}

const LINK = 170; // max distance (px) for two nodes to be connected
const POINTER_LINK = 170;
const MAX_SIGNALS = 16;

/**
 * A slowly drifting network of nodes where small signals travel along the links and sometimes hop
 * onward, like information passing between connected health systems. Signals burst out of the
 * centre whenever `pulse` changes (the carousel moving), and nearby links reach toward the cursor.
 * aria-hidden; decorative.
 */
export function SignalNetwork({ pulse }: { pulse: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const burst = useRef(0); // pending bursts requested by `pulse` changes
  const seen = useRef(pulse);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const pointer = trackPointer(parent);

    let nodes: Node[] = [];
    let signals: Signal[] = [];
    let edges: [number, number][] = [];
    let spawnIn = 0.4;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const neighbours = (i: number) => edges.filter(([a, b]) => a === i || b === i).map(([a, b]) => (a === i ? b : a));

    const send = (from: number) => {
      if (signals.length >= MAX_SIGNALS) return;
      const next = neighbours(from);
      if (!next.length) return;
      signals.push({ a: from, b: next[(Math.random() * next.length) | 0], p: 0, speed: rand(0.55, 0.9) });
    };

    const stop = runCanvas(canvas, {
      resize(w, h) {
        const count = Math.max(24, Math.min(90, Math.round((w * h) / 11000)));
        nodes = Array.from({ length: count }, () => ({
          x: rand(0, w),
          y: rand(0, h),
          vx: rand(-7, 7),
          vy: rand(-7, 7),
          r: rand(1.4, 2.6),
          flash: 0,
        }));
        signals = [];
      },
      frame(ctx, w, h, _t, dt) {
        const { x: px, y: py, active } = pointer.state;

        // move nodes (wrap around the edges); nodes lean slightly toward the cursor
        for (const n of nodes) {
          if (active) {
            const d = Math.hypot(px - n.x, py - n.y);
            if (d < 240 && d > 1) {
              n.vx += ((px - n.x) / d) * dt * 5;
              n.vy += ((py - n.y) / d) * dt * 5;
            }
          }
          n.vx *= 1 - dt * 0.15;
          n.vy *= 1 - dt * 0.15;
          const sp = Math.hypot(n.vx, n.vy);
          if (sp > 14) {
            n.vx *= 14 / sp;
            n.vy *= 14 / sp;
          }
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;
          n.flash = Math.max(0, n.flash - dt * 1.6);
        }

        // links
        edges = [];
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
            if (d < LINK) {
              edges.push([i, j]);
              ctx.strokeStyle = `rgba(190, 235, 225, ${(1 - d / LINK) * 0.28})`;
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }

        // links reaching toward the cursor
        if (active) {
          for (const n of nodes) {
            const d = Math.hypot(px - n.x, py - n.y);
            if (d < POINTER_LINK) {
              ctx.strokeStyle = `rgba(210, 245, 235, ${(1 - d / POINTER_LINK) * 0.38})`;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(px, py);
              ctx.stroke();
            }
          }
        }

        // spawn signals on a loose rhythm; bursts launch several from the centre
        spawnIn -= dt;
        if (spawnIn <= 0 && edges.length) {
          spawnIn = rand(0.6, 1.1);
          send(edges[(Math.random() * edges.length) | 0][0]);
        }
        if (burst.current > 0) {
          burst.current = 0;
          const centre = nodes
            .map((n, i) => ({ i, d: Math.hypot(n.x - w / 2, n.y - h / 2) }))
            .sort((a, b) => a.d - b.d)
            .slice(0, 4);
          for (const c of centre) {
            nodes[c.i].flash = 1;
            send(c.i);
          }
        }

        // signals travel along links and sometimes hop onward
        for (const s of signals) s.p += s.speed * dt;
        const arrived = signals.filter((s) => s.p >= 1);
        signals = signals.filter((s) => s.p < 1);
        for (const s of arrived) {
          nodes[s.b].flash = 1;
          if (Math.random() < 0.6) send(s.b);
        }
        for (const s of signals) {
          const A = nodes[s.a];
          const B = nodes[s.b];
          const x = A.x + (B.x - A.x) * s.p;
          const y = A.y + (B.y - A.y) * s.p;
          const tp = Math.max(0, s.p - 0.18);
          const tx = A.x + (B.x - A.x) * tp;
          const ty = A.y + (B.y - A.y) * tp;
          ctx.strokeStyle = "rgba(220, 255, 240, 0.5)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(x, y);
          ctx.stroke();
          ctx.fillStyle = "rgba(200, 255, 230, 0.16)";
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(235, 255, 245, 0.9)";
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.lineWidth = 1;

        // nodes
        for (const n of nodes) {
          ctx.fillStyle = `rgba(215, 245, 235, ${0.38 + n.flash * 0.55})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + n.flash * 2, 0, Math.PI * 2);
          ctx.fill();
        }
      },
    });
    return () => {
      stop();
      pointer.stop();
    };
  }, []);

  // Launch a burst of signals whenever the carousel moves.
  useEffect(() => {
    if (seen.current === pulse) return;
    seen.current = pulse;
    burst.current = 1;
  }, [pulse]);

  return <canvas ref={ref} className="pattern-canvas" aria-hidden="true" />;
}
