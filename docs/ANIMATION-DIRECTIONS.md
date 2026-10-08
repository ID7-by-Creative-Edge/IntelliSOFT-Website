# IntelliSOFT: Animation & Interaction Directions

Proposal only. Nothing here is implemented yet. Each section has two substantially different directions (A and B) with references, technology choice and trade-offs. Pick per section, or mix.

**About the references.** Links below are ones returned by search (Codrops, GSAP, Motion, MDN/Next.js docs, CodePen, Awwwards). I have not opened every page, so treat each as "study this" rather than "verified to do exactly X". Where I could not find a direct link I say so. Awwwards pages are gallery/inspiration pages, not single sites.

## 0. Constraint that shapes everything: the audience's devices

The site serves ministries, hospitals and programme teams across Africa, often on mid-range Android phones and constrained bandwidth. So the plan is **tiered**: every effect has a full version for capable desktops and a lighter or static version for everyone else. Capability gates: `prefers-reduced-motion`, `navigator.connection.saveData`, `deviceMemory`/`hardwareConcurrency`, touch vs pointer, viewport width. WebGL and pinned scroll sections are enhancements, never the only way to reach content.

## 1. Technology selection

| Need | Choice | Why |
|---|---|---|
| Smooth scrolling | **Lenis** | Wraps native scroll (keeps sticky, anchors, accessibility); official GSAP sync. Disabled for reduced motion. [Lenis](https://lenis.darkroom.engineering/) |
| Scroll-linked, pinned, staggered, text/mask reveals, Flip | **GSAP + ScrollTrigger + SplitText + Flip** | One timeline model for everything complex. Per Codrops, SplitText and the other plugins are now free: [5 demos with free GSAP plugins](https://tympanus.net/codrops/?p=93244) |
| Simple entrance reveals, progress bars | **CSS scroll-driven animations** (already used) | Zero JS, compositor-driven. [Codrops intro](https://tympanus.net/codrops/2024/01/17/a-practical-introduction-to-scroll-driven-animations-with-css-scroll-and-view/). Fallback is "no animation", not broken |
| Pattern backgrounds that react to the cursor | **Canvas 2D** (hand-written, ~100 lines) | Cheaper than Three.js for 2D node networks; DPR-capped, pauses off-screen |
| True 3D / shader transitions | **Three.js (or R3F)**, lazy-loaded | Only for 1 or 2 hero moments; see §3 and §13 trade-offs |
| Page transitions | **View Transitions API** | Native, compositor-based. Next.js support is experimental behind `viewTransition` ([docs](https://nextjs.org/docs/app/api-reference/config/next-config-js/viewTransition)); defer until there is more than one page |
| Small UI state (menu, modal, dots) | **CSS + plain React state** | No library needed |
| Motion (Framer) | **Not adopted** | Overlaps GSAP; two animation engines doubles bundle and mental load |
| Lottie | **Not needed** | Nothing in the design calls for pre-authored illustration animation |

Approximate cost, to be measured at build time: Lenis a few KB, GSAP core + ScrollTrigger tens of KB gzipped, Three.js on the order of 150 KB+ gzipped. GSAP and Lenis load after first paint; Three.js only when its section nears the viewport and the device passes the capability check.

## 2. Page-level layer

| Idea | How | Tech | Notes |
|---|---|---|---|
| Entrance sequence | Short (≤900 ms) logo/headline reveal on first load, skipped on repeat visits | GSAP | Never block content; LCP image must paint immediately |
| Scroll progress | Thin teal bar under the header | CSS scroll-driven | Native, free |
| Custom cursor + magnetic CTAs | Dot/ring cursor that grows on links and cards; buttons drift toward the pointer | GSAP `quickTo` | Desktop pointer only; keep the system cursor on text fields |
| Page transitions | Clip-path wipe between routes | View Transitions | Later phase |

References:
| Reference | Link | Study | Translate |
|---|---|---|---|
| Codrops: Custom Cursor Effects | [link](https://tympanus.net/codrops/2019/01/31/custom-cursor-effects/) | Lerp-following cursor, hover states | Ring that expands over cards, "View" label on case studies |
| CodePen: Magnetic button with GSAP | [link](https://codepen.io/Course-Max-One/pen/QwyjPOg) | Pointer-distance pull and elastic release | Header and form CTAs |
| Lenis × GSAP ScrollTrigger on CodePen | [link](https://codepen.io/reksaandhika/pen/gOzmeyv) | Ticker/ScrollTrigger sync | Setup pattern |

## 3. Section-by-section directions

### Header
- **A. Living pill.** Pill shrinks and hides on scroll down, returns on scroll up, with a sliding active-link underline and magnetic CTAs. CSS + a little GSAP. Cheap, high polish.
- **B. Clip-path menu (mobile + desktop "menu" mode).** Menu expands from the toggle button as a circle clip-path, links reveal line by line. GSAP. Medium complexity; needs focus trapping and Esc handling.
- Refs: magnetic button (above); SVG clip-path techniques in [Codrops: Card Expansion with SVG clipPath](https://tympanus.net/codrops/2015/06/18/card-expansion-effect-svg-clippath/) for the expanding-shape principle.

### Hero
- **A. Cinematic layered reveal.** Slides change with a mask wipe (SVG/clip-path), headline revealed line by line through a mask, image parallaxes against text on scroll, slow Ken Burns. GSAP + SplitText + clip-path. Low GPU risk, works on mobile (reduce stagger).
- **B. WebGL displacement + cursor response.** The laptop/dashboard image distorts toward the cursor and slides transition through a displacement map. Three.js. High impact, highest cost: shader work, texture memory, fallback to A needed on low-end devices.
- Refs:
| Reference | Link | Study | Translate |
|---|---|---|---|
| Codrops: SVG Mask Transitions on Scroll | [link](https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/) | Strip/grid masks driven by ScrollTrigger scrub; viewBox virtual units | Slide-to-slide wipe |
| Codrops: Making Stagger Reveal Animations for Text | [link](https://tympanus.net/codrops/?p=50136) | Line/letter reveal structure | H1 entrance |
| Osmo: masked text reveal | [link](https://www.osmo.supply/resource/masked-text-reveal) | Clean masked line reveal | Headline and hero body |
| Codrops: Motion Hover Effects with Image Distortions (Three.js) | [link](https://tympanus.net/codrops/?p=44003) | Displacement-map transitions | Direction B |
| Awwwards: clip-path scroll animation | [link](https://www.awwwards.com/inspiration/clip-path-scroll-animation-balans-kitchen-1) | Clip-path as scroll storytelling | Hero → next section handoff |

### Our Numbers
- **A. Count-up + hairline draw.** Digits roll up once, caption fades in, a thin line draws under each stat (exists partly: count-up). Cheap.
- **B. Scrubbed counting.** Numbers tied to scroll progress through a short pinned beat, so they land as the user scrolls. GSAP ScrollTrigger scrub. Medium; pin must not trap keyboard users.
- Refs: [GSAP ScrollTrigger intro/demos](https://tympanus.net/codrops/?p=50191); [Motion scroll docs](https://motion.dev/docs/react-scroll-animations) for the scrub-to-value principle.

### The Challenge
- **A. Elastic cards (done) + staggered entrance.** Hover expands a card (implemented); add a clip-path image reveal and caption slide-up on entry. CSS/GSAP, cheap.
- **B. Pinned story.** The section pins; each pain point takes focus in turn (image expands to full width via clip-path while the others collapse), ending by handing off to "Where We Come In". It turns three statements into a narrative. GSAP ScrollTrigger pin + Flip. Medium-high; mobile falls back to stacked cards.
- Refs: [Codrops: On-Scroll Animation Ideas for Sticky Sections](https://tympanus.net/codrops/2024/01/31/on-scroll-animation-ideas-for-sticky-sections/); [Codrops: Sticky Grid Scroll](https://tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/); [Awwwards: scroll animation cards](https://www.awwwards.com/inspiration/scroll-animation-cards-okcc-labs).

### Where We Come In (solutions carousel)
- **A. Depth carousel (current, extended).** Native scroll-snap with the centre card active (implemented). Add pointer-tilt on the active card, per-slide background parallax and clip-path crossfade between backgrounds. CSS/GSAP, no pinning, touch-friendly.
- **B. Pinned horizontal scroll.** Vertical scroll drives the track sideways; the active card enlarges and the backdrop wipes between solutions, with a progress indicator. GSAP ScrollTrigger. High impact; conflicts with native swipe on touch and with Lenis nested scrollers, so desktop only, A on touch.
- Refs: [Codrops: Smooth Horizontal Parallax Gallery, DOM to WebGL](https://tympanus.net/codrops/2026/02/19/creating-a-smooth-horizontal-parallax-gallery-from-dom-to-webgl/); [Codrops: Infinite GSAP Scroll Gallery with Parallax and Flip](https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/); [Tuts+: Horizontal scroll with ScrollTrigger](https://webdesign.tutsplus.com/create-horizontal-scroll-animations-with-gsap-scrolltrigger--cms-108881t).

### Who We Work With
- **A. Assembling collage.** Pills slide in along the diagonal with stagger, then respond to cursor at different depths; outline circles drift (implemented). GSAP + CSS mask. Cheap.
- **B. Card ↔ pill linking.** Hovering an audience card lights its pill and swaps the collage image (morph/mask transition), connecting text to imagery. GSAP + SVG masks; MorphSVG can morph pill shapes. Medium.
- Refs: [Codrops: 5 demos with free GSAP plugins (incl. MorphSVG)](https://tympanus.net/codrops/?p=93244); [GSAP Flip docs](https://gsap.com/docs/v3/Plugins/Flip); SVG mask technique in the Codrops mask article above.

### We are Trusted By
- **A. Velocity marquee.** Marquee speeds up and slightly skews with scroll velocity, eases back to idle; pauses on hover. GSAP + Lenis velocity, cheap.
- **B. Path marquee.** Logos travel along a curved SVG path. Visually distinctive, but logos become harder to read; best with few logos.
- Refs: [Codrops: Infinite Marquee Along an SVG Path (React & Motion)](https://tympanus.net/codrops/2025/06/17/building-an-infinite-marquee-along-an-svg-path-with-react-motion/); [Codrops: Infinite loop scrolling](https://tympanus.net/codrops/2023/01/11/getting-creative-with-infinite-loop-scrolling/).

### AI in Healthcare
- **A. Reactive network canvas + shared-element video.** The ring pattern grows into a neural/node network that reacts to the cursor (nodes near the pointer connect and pulse); clicking play expands the thumbnail to the modal via Flip. Canvas 2D + GSAP Flip. Medium, low GPU cost.
- **B. 3D particle scene.** A particle cloud that morphs between "scattered data" and an ordered clinical shape as the section scrolls into view. R3F/Three.js, instanced points. Strongest wow factor and the best storytelling fit for "AI", but needs lazy loading, DPR cap, and a static fallback.
- Refs:
| Reference | Link | Study | Translate |
|---|---|---|---|
| Codrops: Interactive Particles with Three.js (Bruno Imbrizi) | search Codrops for that title (I did not capture a direct link) | Large particle counts with pointer interaction | Direction B |
| 21st.dev ParticleField | [link](https://21st.dev/@ruixen.ui/components/particle-field.md) | Particles + proximity lines + mouse influence | Direction A canvas logic |
| Drei performance helpers | [skills reference](https://playbooks.com/skills/anthemflynn/ccmp/react-three-fiber) | AdaptiveDpr, PerformanceMonitor, instancing | Adaptive quality |
| GSAP Flip layout expansion | [link](https://freefrontend.com/code/gsap-flip-layout-expansion-2026-02-02/) | Card to expanded view | Poster → video modal |
| GSAP forum: app-store card transition | [link](https://gsap.com/community/forums/topic/24940-app-store-card-transition-effect/) | Shared-element expansion | Same |

### Our Work
- **A. Hover transformation (done).** Dark card turns light with the CTA revealing; add a cursor "View" label and arrow nudge.
- **B. Sticky stacking cards.** Cards pin and stack as you scroll, each scaling back as the next arrives; click expands into the case-study page via Flip or View Transitions. CSS `position: sticky` + scroll-driven animation, or GSAP. Medium; mobile stacking works naturally.
- Refs: [CodePen: Stacking Cards, Final Version (CSS scroll-driven)](https://codepen.io/bramus/pen/PobmGme); [CodePen: Sticky cards fade & scale (GSAP)](https://codepen.io/atifsheraz/embed/WbNGOBR/?theme-id=modal); [Codrops: Eduard Bodak portfolio animations (stacking cards)](https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/).

### Reviews
- **A. Living background + staggered cards (partly done).** Network drifts, dimmed (implemented); cards rise in sequence, tilt subtly toward the pointer, quotes reveal by line. CSS/GSAP + SplitText. Cheap.
- **B. Inertial drag carousel.** Draggable track with momentum; the focused card scales up while others dim/blur. GSAP Draggable/Observer. Medium; needs keyboard and button alternatives.
- Refs: [Motion: split text tutorial](https://motion.dev/tutorials/react-split-text) (principle, not library); Osmo masked reveal above.

### Contact form
- **A. Micro-interactions.** Labels float, a focus underline draws, the button morphs into a spinner then a check, fields reflow smoothly to the success message. CSS + SVG, minimal JS. Keeps focus management accessible.
- **B. Conversational stepper.** One question at a time with a progress bar. More engaging but changes the designed form and lowers completion for short forms. I would not choose this unless conversion data supports it.
- Refs: none needed beyond standard CSS/SVG techniques.

### Footer
- **A. Wordmark reveal (partly done).** Letters rise through a mask on entry, background network drifts (implemented).
- **B. Interactive wordmark.** Plus Jakarta Sans is a variable font, so letter weight can respond to cursor proximity, and the network reacts to the pointer. Pure CSS variables + a pointer handler. Cheap and distinctive.
- Refs: [Codrops: Experimental on-scroll text animations with SVG clip-path](https://tympanus.net/codrops/2024/01/10/experimental-on-scroll-text-animations-with-svg-clip-path).

## 4. Awwwards context (for taste calibration)
Healthcare-category examples that surfaced: [Scroll for your health](https://www.awwwards.com/sites/scroll-for-your-health), [Intense Health](https://www.awwwards.com/sites/intense-health), [Comprehensive Healthcare Medical](https://www.awwwards.com/sites/comprehensive-healthcare-medical), [3D Website WebGL Health](https://www.awwwards.com/inspiration/3d-website-webgl-health-anima-wellness-i-peachweb). Open them for tone; the design should stay IntelliSOFT's own.

## 5. Cross-cutting concerns

| Concern | Approach |
|---|---|
| Reduced motion | Disable Lenis, parallax, pinned scrub, cursor effects, particles. Show final states. Keep opacity fades ≤200 ms |
| Mobile / touch | No hover, cursor, or magnetic effects. No pinned horizontal scroll. Fewer staggered items. One-finger scroll never hijacked |
| GPU / battery | Animate `transform`/`opacity`/`clip-path` only. Canvas and WebGL pause when off-screen and cap DPR at 1.5. Adaptive quality via a frame-time monitor |
| Lazy loading | GSAP and Lenis after first paint; Three.js and canvas modules by dynamic import when the section is ~1 viewport away |
| Interaction conflicts | Lenis vs nested scrollers (`data-lenis-prevent` on carousels); pinned sections vs anchor links (use `scroll-padding` and ScrollTrigger refresh); two reveal systems at once (choose GSAP for sections that use it, keep CSS for the rest) |
| Accessibility | Pinned content stays in DOM order and keyboard reachable; no scroll-jacking; focus visible on all custom controls; carousels have buttons; video has captions when supplied |
| Layout stability | Reserve pin-spacer heights; fixed aspect ratios on media; no CLS from reveals (animate transforms, never height) |
| Timing | Entrances 500-800 ms, micro-interactions 150-250 ms; one easing family (`power3.out` / `cubic-bezier(.22,1,.36,1)`) for coherence |
| Maintainability | One `motion/` module: tokens (durations, eases), `useGsap` hook with cleanup, a single capability helper (`canAnimate`, `canWebGL`) |

## 6. Recommended package (ambitious but defensible)

**Ship first:** Lenis + GSAP foundation; hero mask wipes and line reveals; stat count-up with hairline draw; pinned story in The Challenge (desktop); card↔pill linking; velocity marquee; AI reactive network canvas with Flip video modal; sticky stacking "Our Work"; reviews stagger + tilt; footer variable-font wordmark; magnetic CTAs and cursor.

**Second wave (heavier, needs device testing):** pinned horizontal solutions; WebGL hero displacement; R3F particle scene for AI; page transitions once more pages exist.

**Skip unless data supports it:** conversational form stepper; Lottie; a second animation library.

## 7. Decisions needed
1. Are pinned/scroll-linked sections acceptable (they add scroll length), or should everything stay free-flowing?
2. Is Lenis smooth scroll wanted? It adds polish but changes scroll feel and needs the conflict handling above.
3. Is a WebGL moment worth the budget given the audience's devices? If yes, hero or AI section?
4. Do you want a cursor treatment, or keep the system cursor?
5. Which direction (A or B) per section, or "mix as recommended in §6"?
