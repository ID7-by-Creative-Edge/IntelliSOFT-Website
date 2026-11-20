"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Roll } from "@/components/ui/Roll";

const DESKTOP = "(min-width: 1201px)";

/**
 * A header link with a drop-down. `top` is the link itself (it still goes to its own page; leave it out for a heading
 * that is only a label, which opens its list when pressed) and `children` the list of pages under it. On desktop the list opens on hover and closes when the pointer or focus leaves; the small arrow button
 * opens it from the keyboard or a touch screen. In the mobile menu the same button expands it like an accordion.
 */
export function NavGroup({ label, top, children }: { label: string; top?: ReactNode; children: ReactNode }) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // a press anywhere outside closes it
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  // The list closes the moment a page link is pressed, not when the pointer finally leaves it.
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as Element).closest(".navsub a")) setOpen(false);
  };

  const hover = (e: React.PointerEvent, on: boolean) => {
    if (e.pointerType === "mouse" && window.matchMedia(DESKTOP).matches) setOpen(on);
  };

  return (
    <div
      ref={root}
      className={`navgroup${open ? " is-open" : ""}`}
      onPointerEnter={(e) => hover(e, true)}
      onPointerLeave={(e) => hover(e, false)}
      onClick={closeOnLink}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        root.current?.querySelector<HTMLElement>(".navgroup__btn")?.focus();
      }}
    >
      {top ?? (
        <a
          href="#"
          className="navlink"
          role="button"
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls={id}
          data-track="nav"
          data-track-location="header"
          // desktop already opens on hover, so a click there keeps it open; in the mobile menu it toggles
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen((v) => !v || window.matchMedia(DESKTOP).matches);
          }}
        >
          <Roll>{label}</Roll>
        </a>
      )}
      <button
        type="button"
        className="navgroup__btn"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label} menu`}
        // the mobile drawer closes on any click inside it; this button must not
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <svg width="11" height="7" viewBox="0 0 12 8" fill="none" aria-hidden="true">
          <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div id={id} className="navgroup__panel">
        <ul className="navsub">{children}</ul>
      </div>
    </div>
  );
}
