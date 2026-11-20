"use client";

import { useState } from "react";
import { withLinks } from "@/lib/inline-links";
import { paragraphsOf } from "@/lib/paragraphs";
import type { AboutAward } from "@/types/content";

/** Recognition: titles in a list, the open one shows the client's full text. On a phone the text opens under its title. */
export function RecognitionList({ items }: { items: AboutAward[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="abt__recog" style={{ "--n": items.length } as React.CSSProperties}>
      {items.map((a, i) => {
        const isOpen = i === open;
        return (
          <li key={a.name} className="abt__recogitem">
            <button
              type="button"
              className="abt__recogtab"
              aria-expanded={isOpen}
              aria-controls={`recog-${i}`}
              onClick={() => setOpen(i)}
            >
              {a.name}
              <span className="abt__recogicon" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </button>
            <div id={`recog-${i}`} className="abt__recogpanel" data-open={isOpen}>
              {a.year && <p className="abt__recogyear">{a.year}</p>}
              <h3>{a.heading ?? a.name}</h3>
              {paragraphsOf(a.text).map((paragraph) => (
                <p key={paragraph}>{withLinks(paragraph)}</p>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
