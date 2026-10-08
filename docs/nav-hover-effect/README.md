# Header nav hover effect (spring pill)

Files:
- `spring.ts`    – tiny spring animator (stiffness 259, damping 23.2)
- `NavHover.tsx` – React client component (header + nav + pill + veil)
- `nav-hover.css` – styles (desktop >= 901px)

Usage: `<NavHover links={[{ label: "Home", href: "/" }, ...]} />`, import `nav-hover.css` globally.

## Prompt to give another chat

Build a desktop nav hover highlight (React + TypeScript, no animation libraries). Use the attached
`spring.ts`, `NavHover.tsx` and `nav-hover.css` as the reference implementation and keep these behaviours exactly:

- ONE teal pill inside the `<nav>`, absolutely positioned behind the links (pill z-index 0, links z-index 1).
- Resting ("parked") pose: below and slightly left of the first link (y = linkHeight x 1.35), 40% scale, opacity 0.
- First hover: the pill springs up from the parked pose to the hovered link, growing to 100% scale, fading in,
  taking the link's offsetLeft and offsetWidth.
- Moving between links: the same pill slides and resizes to the new link. It must not restart; a spring keeps its
  velocity when interrupted mid-flight.
- Leaving the nav (or blur): the pill returns to the parked pose.
- Hovered link text turns white with a 0.1s delay, so it changes as the pill arrives.
- While any link is hovered, a fixed veil fades in over 0.4s (rgba(11,58,69,.16) + backdrop-filter blur(10px)),
  sitting below the header bar.
- Spring: hand-rolled on x, y, width, scale and opacity; stiffness 259, damping 23.2 (slightly under-damped,
  ~4% overshoot, settles in ~0.45s); integrate in 1/240s substeps; cap frame dt at 1/20s. No CSS transitions on the pill.
- Also triggers on keyboard focus/blur; mouse pointers only (pointerType === "mouse"); desktop only (>= 901px);
  with prefers-reduced-motion the pill jumps instead of springing; on resize re-measure and jump without animating.

The header must be its own stacking layer (position: fixed + z-index) so the veil's z-index:-1 sits above the page
but below the bar.
