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
  const palette = { sea: read("--globe-sea"), land: read("--globe-land"), glow: read("--globe-glow"), arc: read("--globe-arc") };
  probe.remove();
  return palette;
}

/**
 * A 3D globe for the "Where We Work" section, in the style of Aceternity's GitHub Globe: dotted land, a soft glow and arcs
 * that run from headquarters to each project country. It turns to the selected country, can be dragged, and puts a real
 * button on every country (it selects on click or focus, not hover, because the globe turns under the pointer) (so the keyboard, screen readers and touch all work). three.js loads only when the section
 * scrolls into view, and drawing pauses whenever it is off screen.
 */
export function Globe({
  points,
  active,
  onSelect,
  label,
}: {
  points: GlobePoint[];
  active: number;
  onSelect: (index: number) => void;
  label: string;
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
      const [THREE, { default: ThreeGlobe }, { land }] = await Promise.all([
        import("three"),
        import("three-globe"),
        import("@/content/globe-data.json"),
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
        .hexPolygonsData([{ type: "Feature", properties: {}, geometry: land }])
        .hexPolygonResolution(3)
        .hexPolygonMargin(0.62)
        .hexPolygonsTransitionDuration(0)
        .hexPolygonColor(() => palette.land)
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

      const turn = new THREE.Group() as Group;
      turn.add(globe);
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
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // load three.js only when the section is about to be seen
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        start().catch((error) => {
          console.error("Globe failed to start", error);
          setFailed(true);
        });
      },
      { rootMargin: "300px" },
    );
    loader.observe(frame);
    return () => {
      cancelled = true;
      loader.disconnect();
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
              className={`globe__dot${p.hq ? " is-hq" : ""}${i === active ? " is-active" : ""}`}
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
