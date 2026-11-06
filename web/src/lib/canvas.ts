"use client";

export interface CanvasHandlers {
  /** Called on mount and whenever the size changes (CSS pixels). Rebuild any size-dependent state here. */
  resize?: (w: number, h: number) => void;
  /** Draw one frame. `t` is a timestamp in ms, `dt` the seconds since the previous frame (capped). */
  frame: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, dt: number) => void;
}

const MAX_DPR = 1.5; // sharp enough for thin lines, cheap enough for mid-range phones

/**
 * Runs a decorative canvas animation sized to its parent element.
 * - pauses while off-screen or in a background tab
 * - draws a single still frame (no loop) when the visitor prefers reduced motion
 * - `opts.maxFps` caps the frame rate, for heavy canvases that do not need 60 frames a second
 * Returns a cleanup function.
 */
export function runCanvas(canvas: HTMLCanvasElement, handlers: CanvasHandlers, opts: { maxFps?: number } = {}): () => void {
  const parent = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  if (!parent || !ctx) return () => {};

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0;
  let h = 0;
  let raf = 0;
  let last = 0;
  let visible = false;
  let running = false;
  const minGap = opts.maxFps ? 1000 / opts.maxFps - 4 : 0; // a little under the target, so 60Hz screens do not skip every other frame

  const size = () => {
    const rect = parent.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    handlers.resize?.(w, h);
    if (reduced || !running) draw(performance.now(), 0);
  };

  const draw = (t: number, dt: number) => {
    ctx.clearRect(0, 0, w, h);
    handlers.frame(ctx, w, h, t, dt);
  };

  const loop = (t: number) => {
    raf = requestAnimationFrame(loop);
    if (last && t - last < minGap) return;
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
    last = t;
    draw(t, dt);
  };

  const update = () => {
    const shouldRun = !reduced && visible && !document.hidden;
    if (shouldRun && !running) {
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  };

  const ro = new ResizeObserver(size);
  ro.observe(parent);
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    update();
  });
  io.observe(parent);
  document.addEventListener("visibilitychange", update);
  size();

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", update);
  };
}

/** Tracks the mouse position inside `el` (CSS pixels, relative to it). Touch input is ignored. */
export function trackPointer(el: HTMLElement) {
  const state: { x: number; y: number; active: boolean } = { x: 0, y: 0, active: false };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    state.x = e.clientX - r.left;
    state.y = e.clientY - r.top;
    state.active = true;
  };
  const leave = () => (state.active = false);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return { state, stop: () => (el.removeEventListener("pointermove", move), el.removeEventListener("pointerleave", leave)) };
}
