"use client";

import { useEffect, useId, useRef, useState } from "react";

export interface DropdownOption {
  value: string;
  label: string;
}

/**
 * A styled drop-down for filters, in place of the browser's own menu. It follows the usual listbox pattern: the button
 * opens the list, the arrow keys, Home and End move through it, Enter or Space picks, Escape closes, and typing a
 * letter jumps to the next option starting with it. `id` lets an outside <label htmlFor> name the button; without one,
 * pass `ariaLabel`. `prefix` is shown before the chosen value ("Topic: All topics"). `pill` gives the rounded filter-bar look.
 */
export function Dropdown({
  id,
  value,
  options,
  onChange,
  ariaLabel,
  prefix,
  pill = false,
  alignEnd = false,
}: {
  id?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  ariaLabel?: string;
  prefix?: string;
  pill?: boolean;
  alignEnd?: boolean;
}) {
  const uid = useId();
  const listId = `${uid}-list`;
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  const [active, setActive] = useState(selected);

  // close on a press anywhere outside
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  // keep the highlighted option in view
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(selected);
    setOpen(true);
  };
  const choose = (i: number) => {
    const option = options[i];
    if (option) onChange(option.value);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowUp": {
        e.preventDefault();
        if (!open) return openList();
        setActive((i) => Math.min(last, Math.max(0, i + (e.key === "ArrowDown" ? 1 : -1))));
        return;
      }
      case "Home":
      case "End":
        if (open) {
          e.preventDefault();
          setActive(e.key === "Home" ? 0 : last);
        }
        return;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openList();
        return;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        return;
      case "Tab":
        setOpen(false);
        return;
    }
    // type-ahead: the next option that starts with the letter pressed
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const letter = e.key.toLowerCase();
      const at = [...options.keys()].find((n) => n > active && options[n]!.label.toLowerCase().startsWith(letter)) ?? options.findIndex((o) => o.label.toLowerCase().startsWith(letter));
      if (at >= 0) {
        if (!open) setOpen(true);
        setActive(at);
      }
    }
  };

  return (
    <div ref={root} className={`dd${pill ? " dd--pill" : ""}${alignEnd ? " dd--end" : ""}${open ? " is-open" : ""}`}>
      <button
        id={id}
        type="button"
        className="dd__btn"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span className="dd__value">
          {prefix && <span className="dd__prefix">{prefix} </span>}
          {options[selected]?.label}
        </span>
        <svg className="dd__chev" width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
          <path d="m1 1.5 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* data-lenis-prevent: the wheel scrolls this list, not the smooth-scrolled page behind it */}
      <ul ref={list} id={listId} role="listbox" className="dd__list" hidden={!open} aria-label={ariaLabel} data-lenis-prevent>
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={o.value === value}
            className={`dd__opt${i === active ? " is-active" : ""}`}
            // keep focus on the button while picking
            onMouseDown={(e) => e.preventDefault()}
            onMouseEnter={() => setActive(i)}
            onClick={() => choose(i)}
          >
            {o.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
