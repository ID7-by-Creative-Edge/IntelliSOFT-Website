"use client";

import { useEffect, useRef, useState } from "react";
import type { Group, PerspectiveCamera, Vector3, WebGLRenderer } from "three";

export interface GlobePoint {
  name: string;
  lat: number;
  lng: number;
  hq: boolean;
}

/** The brand colours the globe is drawn in (read from the page, so the CSS stays the one place they are set). */
interface Palette {
  sea: string;
  land: string;
  glow: string;
  arc: string;
}

const DEG = Math.PI / 180;
const EASE = 0.07; // how quickly the globe turns to the selected country: a fraction of the remaining turn per frame
const DRAG_TURN = 0.005; // radians of turn per pixel dragged
const SPIN = (2 * Math.PI) / 200; // radians per second of the slow drift: one full turn in about three minutes (Aceternity's is about two)

/** The turn that brings a place to the front of the globe, a little left of centre so the arcs from it show their curve. */
const facing = (lat: number, lng: number) => ({ x: lat * DEG + 0.15, y: -lng * DEG - 0.4 });

/** Resolves each colour variable to a real colour, whatever it is built from (a hex, another variable, a colour-mix). */
function readPalette(el: HTMLElement): Palette {
  const probe = document.createElement("span");
  el.appendChild(probe);
  const read = (name: string) => {
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color;
  };
  const palette = {
    sea: read("--globe-sea"),
    land: read("--globe-land"),
    glow: read("--globe-glow"),
    arc: read("--globe-arc"),
  };
  probe.remove();
  return palette;
}

const TILE_RADIUS = 0.36; // globe units (the globe's radius is 100): about 0.2 degrees, the size the hexagon fill used
const TILE_LIFT = 0.002; // as a fraction of the radius: just above the sea, so the two never flicker against each other
const TILES_PER_FRAME = 1500; // placing all of them in one go blocked the main thread for ~150-180ms, long enough to stutter a scroll in progress

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * The land: one small hexagon at each pre-computed spot (see scripts/make-globe-data.mjs), drawn as a single batch. Each
 * tile lies flat on the surface, lined up with east and north. Building the same land with the library's own hexagon layer
 * took about a second on the first frame, which froze scrolling; placing the tiles a batch at a time, a frame apart, keeps
 * any one frame from being blocked for long, at the cost of the land appearing a few frames later.
 */
async function buildLand(THREE: typeof import("three"), globe: { getCoords: (lat: number, lng: number, alt: number) => { x: number; y: number; z: number } }, dots: number[], color: string) {
  const count = dots.length / 2;
  const tile = new THREE.CircleGeometry(TILE_RADIUS, 6);
  const mesh = new THREE.InstancedMesh(tile, new THREE.MeshLambertMaterial({ color }), count);
  const normal = new THREE.Vector3();
  const east = new THREE.Vector3();
  const north = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const placed = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    const c = globe.getCoords(dots[2 * i]!, dots[2 * i + 1]!, TILE_LIFT);
    normal.set(c.x, c.y, c.z).normalize();
    east.crossVectors(up, normal).normalize();
    north.crossVectors(normal, east);
    placed.makeBasis(east, north, normal).setPosition(c.x, c.y, c.z);
    mesh.setMatrixAt(i, placed);
    if (i % TILES_PER_FRAME === TILES_PER_FRAME - 1) await nextFrame();
  }
  return mesh;
}

/**
 * A 3D globe for the "Where We Work" section, in the style of Aceternity's GitHub Globe: dotted land, a soft glow and arcs
 * that run from headquarters to each project country. It turns to the selected country, can be dragged, and puts a real
 * button on every country (it selects on click or focus, not hover, because the globe turns under the pointer) (so the keyboard, screen readers and touch all work). three.js loads when the browser is idle after
 * the page loads (or when the section comes into view, if that is sooner), and drawing pauses whenever it is off screen.
 */
export function Globe({
  points,
  active,
  onSelect,
  label,
  highlighted,
}: {
  points: GlobePoint[];
  active: number;
  onSelect: (index: number) => void;
  label: string;
  /** Names of the points to pick out in the accent colour (for example, the countries of the region open in the list beside the globe). */
  highlighted?: Set<string>;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const canvasHost = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLButtonElement | null)[]>([]);
  const aim = useRef(facing(points[active]?.lat ?? 0, points[active]?.lng ?? 0));
  const [failed, setFailed] = useState(false);

  // turn to the selected country
  useEffect(() => {
    const p = points[active];
    if (!p) return;
    const next = facing(p.lat, p.lng);
    // take the shorter way round
    aim.current.y += ((((next.y - aim.current.y) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
    aim.current.x = next.x;
  }, [active, points]);

  useEffect(() => {
    const host = canvasHost.current;
    const frame = stage.current;
    if (!host || !frame) return;
    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const [THREE, { default: ThreeGlobe }, { default: landDots }] = await Promise.all([
        import("three"),
        import("three-globe"),
        import("@/content/globe-land-dots.json"),
      ]);
      if (cancelled) return;

      const palette = readPalette(frame);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);

      const home = points.find((p) => p.hq) ?? points[0];
      const globe = new ThreeGlobe({ animateIn: false })
        .showGlobe(true)
        .showAtmosphere(true)
        .atmosphereColor(palette.glow)
        .atmosphereAltitude(0.25)
        .arcsData(points.filter((p) => p !== home).map((p) => ({ startLat: home.lat, startLng: home.lng, endLat: p.lat, endLng: p.lng })))
        .arcColor(() => palette.arc)
        .arcAltitudeAutoScale(0.25)
        .arcStroke(0.6)
        .arcDashLength(0.7)
        .arcDashGap(0.6)
        .arcDashAnimateTime(reduced ? 0 : 3200);
      const sea = globe.globeMaterial() as import("three").MeshPhongMaterial;
      sea.color = new THREE.Color(palette.sea);
      sea.emissive = new THREE.Color(palette.sea);
      sea.emissiveIntensity = 0.55;
      sea.shininess = 0.6;

      const land = await buildLand(THREE, globe, landDots as number[], palette.land);
      if (cancelled) {
        // the component went away mid-build (buildLand yields between batches): undo the two things set up before it
        land.geometry.dispose();
        (land.material as import("three").Material).dispose();
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }

      const turn = new THREE.Group() as Group;
      turn.add(globe, land);
      const scene = new THREE.Scene();
      scene.add(turn, new THREE.AmbientLight(0xffffff, 1.2));
      const sun = new THREE.DirectionalLight(0xffffff, 1.4);
      sun.position.set(-200, 300, 300);
      scene.add(sun);
      const camera = new THREE.PerspectiveCamera(40, 1, 1, 2000) as PerspectiveCamera;
      camera.position.z = 360;
      turn.rotation.set(aim.current.x, aim.current.y, 0);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = frame;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const sizeWatch = new ResizeObserver(resize);
      sizeWatch.observe(frame);

      // dragging turns the globe; the page still scrolls normally (touch-action is left alone vertically)
      let dragging: { x: number; y: number } | null = null;
      let hovered = false; // the drift stops while the pointer is over the globe, so a country can be picked
      const enter = () => (hovered = true);
      const leave = () => (hovered = false);
      frame.addEventListener("pointerenter", enter);
      frame.addEventListener("pointerleave", leave);
      const down = (e: PointerEvent) => {
        if ((e.target as Element).closest("button")) return;
        dragging = { x: e.clientX, y: e.clientY };
        frame.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        aim.current.y += (e.clientX - dragging.x) * DRAG_TURN;
        aim.current.x = Math.max(-1.2, Math.min(1.2, aim.current.x + (e.clientY - dragging.y) * DRAG_TURN));
        dragging = { x: e.clientX, y: e.clientY };
      };
      const up = () => (dragging = null);
      frame.addEventListener("pointerdown", down);
      frame.addEventListener("pointermove", move);
      frame.addEventListener("pointerup", up);
      frame.addEventListener("pointercancel", up);

      const world = new THREE.Vector3() as Vector3;
      const toCamera = new THREE.Vector3() as Vector3;
      const placeDots = () => {
        const { clientWidth: w, clientHeight: h } = frame;
        points.forEach((p, i) => {
          const dot = dots.current[i];
          if (!dot) return;
          const c = globe.getCoords(p.lat, p.lng, 0);
          world.set(c.x, c.y, c.z).applyMatrix4(turn.matrixWorld);
          toCamera.copy(camera.position).sub(world).normalize();
          const front = world.clone().normalize().dot(toCamera) > 0.18; // on the side we can see
          world.project(camera);
          dot.style.transform = `translate(${((world.x + 1) / 2) * w}px, ${((1 - world.y) / 2) * h}px) translate(-50%, -50%)`;
          dot.style.opacity = front ? "1" : "0";
          dot.style.pointerEvents = front ? "auto" : "none";
          dot.tabIndex = front ? 0 : -1;
        });
      };

      let visible = true;
      let raf = 0;
      let last = performance.now();
      const tick = (now = performance.now()) => {
        raf = requestAnimationFrame(tick);
        const seconds = Math.min((now - last) / 1000, 0.1); // a long gap (a hidden tab) must not make the globe jump
        last = now;
        if (!visible || document.hidden) return;
        if (!reduced && !hovered && !dragging) aim.current.y += SPIN * seconds;
        const { x, y } = turn.rotation;
        const ease = reduced ? 1 : EASE;
        turn.rotation.set(x + (aim.current.x - x) * ease, y + (aim.current.y - y) * ease, 0);
        turn.updateMatrixWorld();
        renderer.render(scene, camera);
        placeDots();
      };
      tick();
      const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      watch.observe(frame);

      stop = () => {
        cancelAnimationFrame(raf);
        watch.disconnect();
        sizeWatch.disconnect();
        frame.removeEventListener("pointerenter", enter);
        frame.removeEventListener("pointerleave", leave);
        frame.removeEventListener("pointerdown", down);
        frame.removeEventListener("pointermove", move);
        frame.removeEventListener("pointerup", up);
        frame.removeEventListener("pointercancel", up);
        land.geometry.dispose();
        (land.material as import("three").Material).dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Load three.js and build the globe when the browser is idle after the page loads, so no work is left for the moment
    // someone scrolls toward it. If they get to the section first, start then.
    let started = false;
    const begin = () => {
      if (started || cancelled) return;
      started = true;
      nearby.disconnect();
      start().catch((error) => {
        console.error("Globe failed to start", error);
        setFailed(true);
      });
    };
    const nearby = new IntersectionObserver(([entry]) => entry.isIntersecting && begin());
    nearby.observe(frame);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(begin, { timeout: 4000 }) : window.setTimeout(begin, 2000);
    return () => {
      cancelled = true;
      nearby.disconnect();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop();
    };
  }, [points]);

  return (
    <div className="globe" ref={stage} role="group" aria-label={label}>
      {!failed && <div className="globe__canvas" ref={canvasHost} aria-hidden="true" />}
      <ul className="globe__dots">
        {points.map((p, i) => (
          <li key={p.name}>
            <button
              type="button"
              ref={(el) => {
                dots.current[i] = el;
              }}
              className={`globe__dot${highlighted?.has(p.name) ? " is-region" : ""}${p.hq ? " is-hq" : ""}${i === active ? " is-active" : ""}`}
              style={{ "--d": `${(i % 6) * 0.35}s`, opacity: 0 } as React.CSSProperties}
              aria-label={p.hq ? `${p.name}, headquarters` : p.name}
              aria-pressed={i === active}
              onFocus={() => onSelect(i)}
              onClick={() => onSelect(i)}
            >
              <span className="globe__ring" aria-hidden="true" />
              <span className="globe__core" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
