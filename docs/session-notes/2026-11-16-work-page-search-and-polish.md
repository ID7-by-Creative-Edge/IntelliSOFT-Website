# Session notes: IntelliSOFT website, 2026-11-16

Emergency backup written by hand before compaction. Root: `intellisoft/`. `web/` is Next.js 16 (App Router, TS), `cms/` is Strapi 5 in Docker. Nothing from this session is committed. Last commit pushed to origin main: `0e0b185`.

## What was asked and done

### Earlier in the session (before the first compaction)
- Batch of fixes: AI video swap, team updates (Dorah Rioba photo and title, Eric Maira and Caleb Njaramba added with no photo), project screenshots and galleries (eCHIS, Contraceptive Innovation BI Hub), OHS copy and article links, eHospital copy (OpenMRS 3.x badge, two FAQs), Cal.com demo booking page.
- Case-study filter changes (multi-select, sticky) were built and then **reverted at the user's request**.
- Eight storyless projects got short stories, so all 109 projects now have a project page (none redirect to Contact).
- Back-navigation scroll reset fixed (`lib/scroll.ts` `syncToBrowserScroll`, `SmoothScroll.tsx` popstate flag).
- Page transition: rounded sheet slide-over (`vt-sheet` / `vt-recede` in `styles/14-scroll-and-large-screens.css`).
- Tall or mismatched gallery images shown whole over a blurred backdrop (`CaseGallery.tsx`, `11-case-studies.css`).
- Video thumbnails and the YouTube description beside each video (`CaseMedia.tsx`, `CaseVideo.tsx`, `lib/youtube.ts`, `lib/youtube-details.ts` plus test, `next.config.ts` remotePatterns for `i.ytimg.com`).

### This stretch
1. **Search on /work** (facts only, as agreed)
   - New `web/src/lib/project-search.ts` (`wordsOf`, `searchWords`, `matchesQuery`) and `project-search.test.ts` (8 tests, added to the `npm test` list in `package.json`).
   - Matches the start of words, ignoring case and accents; every typed word must match. Fields: title, summary, cardText, eyebrow, region, filterCountry/Solution/Area/Partner, facts values.
   - UI in `components/work/ProjectExplorer.tsx`: pill field above the dropdowns; search counts as an active filter; empty state names the term; "Clear search and filters" button; `work_search` tracking event 1.2 s after typing stops. Styles in `styles/20-work.css` (`.wx__search*`).
   - Verified in the preview: "immuni" gives 4 results, a nonsense word shows the empty state, "chanjo" gives 0 (by design, "OpenCHANJO" is one word).
2. **List animation on /work**: cards rise in left to right on page turn or filter change (grid `key={gridKey}`, `@keyframes wcard-in`, reduced motion respected). Typing does not replay it. Page turns now glide (`glideToElement` replaces `jumpToElement` in `lib/scroll.ts`).
3. **Removed the "All projects / Case studies" chips** (they were identical once every project had a story). Removed `onlyStories` state and `.wx__chip*` CSS.
4. **Dropdown scrolling**: Lenis was taking the mouse wheel. Added `data-lenis-prevent` to the list in `components/ui/Dropdown.tsx` and `overscroll-behavior: contain` to `.dd__list` in `styles/24-insights.css`. Verified: the list scrolled 300px, the page stayed put. Also affects the Insights filters (same component).
5. **Demo buttons audit**: only the header "Schedule a Demo" and the two eHospital buttons exist, all already pointing to `/book-a-demo`. Every other CTA is a general "Talk to Us" to `/contact`; left as is.
6. **About page**: added Dr. Dorah Rioba to the Leadership team (`content/about.ts`: `TEAM_PHOTOS`, `LEADERS`, `LEADER_ORDER`; order now follows `LEADERS`). Local CMS reseeded. Verified: photo and title show after Kiragu Ngunya.
7. **Rule set**: global `~/.claude/CLAUDE.md` now says to write session notes to `docs/session-notes/` before any compaction (this file is the first).

### Answers given without code changes
- Page transitions: only forward link clicks animate; the browser Back button has no transition. Proposal pending (reverse sheet on back; sibling menu moves use the sheet or a crossfade; skip on Safari swipe-back). **Awaiting the user's go-ahead and choice.**
- Cal.com booking: page built; `/book-a-demo` redirects to `/contact` until `NEXT_PUBLIC_CALCOM_LINK` is set.

## Decisions and why
- Search is facts-only, not full story text: lighter page, runs in the browser, no CMS change.
- Chips removed rather than redefined as "Featured": no clear rule yet; revisit when real copy is in.
- Kept "Talk to Us" CTAs on Contact: a demo slot only fits products that can be shown.

## Open items for the user
- Cal.com: set `NEXT_PUBLIC_CALCOM_LINK` (format `account/event`) in `web/.env.local` and on Vercel, then redeploy (build-time value).
- Dorah Rioba's title conflicts between the sheet ("Business Development, Contracts and Grants Manager") and the Drive doc ("Senior Technical Lead…"). Eric Maira and Caleb Njaramba have no photos.
- "Powered by Bahmni" plus the new OpenMRS 3.x badge on eHospital: confirm.
- eCHIS and the eight new stories are minimal placeholders: real copy needed.
- Mama's Hub Play Store link is missing (the old one 404s).
- `portal.health.go.ke` has a revoked certificate (Ministry of Health to fix).
- Videos not yet placed or uploaded: Kenya Editors' Guild interview (`IgWvxfpznls`), OpenCHANJO, GOAL; the Disease surveillance homepage slide has no video.
- Production CMS on Vercel is not reseeded; no production build run; the `next.config.ts` change needs a deploy.
- YouTube description scraping may break if YouTube changes its page.
- Card covers on `/work` still crop (only project-page galleries use the blur treatment).
- Per-card stagger on the card animation would need a small `WorkCard` change (currently column-based only).
- Not yet run this stretch: `npm test` and `npx tsc --noEmit` (the tools failed on a transient check error). Run both.

## How to resume
Run from the repo root in Git Bash.

```bash
export MSYS_NO_PATHCONV=1
# tests and types
cd web && npm test && npx tsc --noEmit && cd ..
# reseed the local CMS after content changes
node scripts/make-seed-json.mjs
docker compose cp seed/content.json cms:/tmp/seed/content.json
docker compose cp web/public/images cms:/tmp/seed/
docker compose cp cms/scripts/seed-from-fallback.js cms:/app/seed-from-fallback.js
docker compose exec -T cms node seed-from-fallback.js /tmp/seed
```

- Dev server: `next dev -p 3200` via the preview tool (`intellisoft-web`); open `http://localhost:3200/work`.
- After a reseed the site can show stale CMS data for a moment (CMS fetches are cached 1 h, `revalidate: 3600`); reload once or twice.
- Strapi limits: FAQ and fact values 255 chars, metaTitle 70, metaDescription 170.
- Tool-output quirk: doubled backslashes in displayed text collapse to single ones. Use `String.raw`, or write files with Python `chr(92)`, and check bytes with `od -c`.
- `npm test` runs `.ts` files via type stripping and needs `.ts` extensions in relative imports.

## 2026-11-17 stretch (ten project pages, categories, globe, solution map)
- Asked: Liberia/CMMB screenshots; ten missing project pages; slider height and centring; doc categories on /work with the original eight (sub-categories only under Disease and Program-Specific); a backup of the flat version; client text kept verbatim; every project country on the globe; a solutions-to-projects map for review.
- Done: ten profiles in `web/src/content/project-profiles.ts` (orders 68-77) using the doc's text as written; `web/src/lib/project-areas.ts` (+test) and `ProjectExplorer.tsx` for category and sub-category filtering; 18 countries added to `locations` in `web/src/content/fallback.ts` (test in `globe-data.test.ts`); slider CSS in `web/src/styles/11-case-studies.css`; backup in `docs/backups/2026-11-17-flat-health-areas/` (README has restore commands).
- Open: solutions-to-projects map is in `docs/solution-project-map.md`, awaiting the user's decisions; nothing in solution pages changed. Production CMS not reseeded; nothing committed.
- Resume: `node scripts/make-seed-json.mjs`, then the docker cp/exec reseed steps from earlier notes, then POST /api/revalidate.

## Files changed this stretch
`web/src/lib/project-search.ts` (new), `web/src/lib/project-search.test.ts` (new), `web/package.json`, `web/src/components/work/ProjectExplorer.tsx`, `web/src/styles/20-work.css`, `web/src/lib/scroll.ts`, `web/src/components/ui/Dropdown.tsx`, `web/src/styles/24-insights.css`, `web/src/content/about.ts`, `~/.claude/CLAUDE.md` (outside the repo).

## 2026-11-17 stretch: Insights polish

**Asked:** visual map of the solution-project map; make the single event/article template match the other pages; fix Back from an article to /insights; explain why news cards are not clickable; sort filter too close to the cards; (mid-turn) "for our work, we now have case studies".

**Done**
- `docs/solution-project-map.html`: standalone interactive map (generated; the md/html are built by scripts, see below). Awaiting the user's decisions on the 16 unplaced projects, 3 doubtful links, 13 mismatched /work tags, layer pages and the eHospital cards.
- Article header is now the pale rounded `solhero` panel (`web/src/components/insights/ArticleSections.tsx`, `web/src/styles/24-insights.css`); `.inshead` got bottom margin so Sort no longer touches the cards.
- News cards: no body means no page, so they stay unclickable and are kept out of the featured block (`pickFeatured` filters `hasPage`). Three News items about our own projects now link to their /work case study through a new optional `Article.caseStudySlug` (`web/src/types/content.ts`, `web/src/content/articles.ts`, Strapi `article` schema). `articleHref` falls back to `/work/<caseStudySlug>`. Interpretation of the mid-turn message is unconfirmed with the user.
- Back button: the list view (type, search, topic, country, sort, loaded count) lives in the address. `InsightsBrowser` reads it with `useSearchParams` and writes it with `history.replaceState(null, ...)`. Reading it on the server did not work because Next restores a cached copy of the page on Back. Helpers `parseInsightsView` / `insightsQuery` in `web/src/lib/articles.ts`; `/insights/page.tsx` no longer reads searchParams.

**Verified** (in-app browser, localhost:3200): filter to Events, open a card, Back returns with the Events chip, `?type=Event` and 2 cards; Load more (12 cards), open an article, Back returns 12 cards; a direct load of `/insights?type=Event&sort=oldest` renders Events pressed. `tsc --noEmit` clean; `npm test` 54 pass.

**Open**
- Not checked: mobile layout of the article header; the scroll position on Back.
- Production CMS reseed (needs the new `caseStudySlug` field in Strapi) and deploy not done; nothing committed.
- Earlier gap-report items still open (missing videos, Mama's Hub Play Store link, Grand Challenges quote, NPHIIS and Safe Mama facts, two Contraceptive Hub placeholders, globe placeholder countries).

**Resume**
- Dev server: `intellisoft-web` in `id7-landing/.claude/launch.json` (port 3200).
- Reseed: from the repo root with `MSYS_NO_PATHCONV=1`: `node scripts/make-seed-json.mjs`; `docker compose cp seed/content.json cms:/tmp/seed/content.json`; `docker compose cp cms/scripts/seed-from-fallback.js cms:/app/seed-from-fallback.js`; `docker compose exec -T cms node seed-from-fallback.js /tmp/seed`; then `POST /api/revalidate` (twice if needed).
- Map regeneration: scripts in the temp folder `src6` (`build-map.mjs`, `build-visual.mjs`); the generator holds the "Decisions for you" text.

## 2026-11-17 stretch: globe trim, HQ colour, footer, scroll lag

**Asked and done**
- Footer wordmark hover no longer reacts to the social icons: the hover zone in `web/src/components/layout/FooterWordmark.tsx` now starts at the wordmark's top edge instead of above it.
- Globe countries cut to 13 (Nairobi/Kenya HQ, Nigeria, Ethiopia, South Sudan, Uganda, Botswana, Haiti, Mozambique, Liberia, Rwanda, Zimbabwe, Sierra Leone, Niger) in `web/src/content/fallback.ts`, so the "10+ African Countries" stat holds. The other 13 from the Project Profiles doc's 26-country table are kept in `web/src/content/globe-reserve.ts` with a note on how to restore them (client has not confirmed them).
- HQ dot is gold (`--globe-hq` in `web/src/styles/13-world-map.css`), and stays gold when hovered or selected.
- Insights article: text column widened (`.artbody--solo`), bare URLs clickable (`linkParts` in `web/src/lib/articles.ts`, `LinkedText` in `ArticleSections.tsx`), body font reduced. Back from an article restores the same list (`InsightsBrowser` reads `useSearchParams`, writes with `replaceState`).
- Scroll lag hero → stats → globe: land is now pre-computed (`scripts/make-globe-data.mjs` writes `web/src/content/globe-land-dots.json`, 10,744 hexagon tiles; `globe-data.json` is now `{ places }` only) and drawn as one `InstancedMesh` in `web/src/components/ui/Globe.tsx`. The globe also starts building when the browser is idle instead of when the section is 300px away.

**Verified**
- `npm test`: 61 pass; `npx tsc --noEmit` clean.
- Browser pane (dev server): before, an 895 ms long task during the hero→stats scroll; after, none during the scroll, worst frame 33 ms, canvas built before scrolling. Remaining 109-167 ms long tasks happen at page load in dev only.
- Visual: land tiles, gold HQ dot, coral arcs render; tiles look slightly smaller/fainter than the old fill. `TILE_RADIUS` (0.36) in `Globe.tsx` is the knob.

**Open / flagged**
- Console shows a React "Each child in a list should have a unique key" warning from a server component (no component name given); source not yet found, not from `Globe.tsx`.
- The transient 500 and `Cannot read properties of null (reading 'url')` in `FeatureBanner` happened right after a reseed/revalidate and cleared on retry (all later loads 200).
- Not done: production CMS reseed (new `caseStudySlug` field and globe list) and deploy. Nothing committed.
- `web/src/content/docs/session-notes/transcript-backups/` (250 MB+, untracked) should move out of `web/src`.

**Resume**
- Regenerate globe data: `node scripts/make-globe-data.mjs`
- Tests: `cd web && npm test`
- Dev server: `intellisoft-web` preview on :3200

## 2026-11-17 stretch: Cure case study and the "All work / Case studies" filter

**Asked:** add a space after "protocols:" in the Global Goods summit article; bring back the "All work" / "Case studies" chips on /work now that case studies exist (South Sudan EMR, St Joseph, Cure, from the Drive folder "Content and case studies"); create the Cure page from its PDF; look at the Hanmak schedule-button flow as an example.

**Done**
- `web/src/content/articles-site.ts:753`: space added after "protocols:".
- New optional flag `isCaseStudy` on `CaseStudy`: `web/src/types/content.ts`, `cms/src/api/case-study/content-types/case-study/schema.json`. Set on `south-sudan-emr` (case-studies.ts), `st-joseph-ehospital-implementation-and-ict` (project-profiles.ts) and the new Cure entry.
- New entry `cure-international-hospital-ehospital` (order 78) in `web/src/content/case-studies.ts`, text from the PDF as written (the source typo "spent time minimal time" is kept). Photos: `web/public/images/work/cure-kenya-{reception,training,workstation}.webp`.
- `web/src/components/work/ProjectExplorer.tsx`: "All work" / "Case studies" chips (reuse `.inschip` / `.insbar__chips`), counted as an active filter, cleared by Reset.
- `web/src/content/case-studies.test.ts`: tests for the three flagged slugs and the Cure story and WebP photos. 63/63 tests pass, `tsc --noEmit` clean.

**Verified:** /work chips filter to 3 case studies on desktop and mobile (no horizontal overflow); Cure page shows all sections, 2 pull quotes, 3 WebP photos, no broken resources.

**Local CMS:** the schema is compiled into the image, so a new field needs `docker compose build cms && docker compose up -d cms` (data volumes survive), then reseed. The seed also needs the new images inside the container: `docker compose cp web/public/images/. cms:/tmp/seed/images`. Use `curl -g` for URLs with brackets.

**Open / flagged**
- Production CMS not rebuilt or reseeded; nothing committed.
- South Sudan EMR and St Joseph pages: the PDFs exist, but the pages still hold placeholder text or a "Real photo needed" card. Offer to fill them from the PDFs.
- World AIDS Day 2022 PDF is not on the site (could go to Insights).
- eHOSPITAL System Architecture Diagram.pdf (13 pages) is not on the site.
- Hanmak-style schedule flow (button opens a booking page with intro, embedded scheduler, About) not built; our /book-a-demo uses Cal.com.
- Omitted from Cure: footnote markers and the "Phase 1 Scope" graphic caption.
- Still open: Kenya Editors' Guild video placement; OpenCHANJO and GOAL `.mov` need YouTube or hosting; Mama's Hub Play Store link (old one 404s); the "unique key" console warning (server component) is untraced.

## 2026-11-17 later: spacing fix, South Sudan EMR and St Joseph filled from the PDFs

- `web/src/styles/11-case-studies.css`: `.squote + .ssec` margin-top (36-64px), so the section after a pull-quote ("Going Forward") has space above its eyebrow.
- South Sudan EMR (`web/src/content/case-studies.ts`): placeholder story replaced with the PDF text (summary, background, journey, nine principles, pain points, adapting, scope of work, outcomes, feedback, takeaways). Cover and gallery from the PDF: `web/public/images/work/south-sudan-emr-*.webp`. "photoNote" removed. Added fact "Started 2019".
- St Joseph (`web/src/content/project-profiles.ts`): story replaced with the PDF text (the profile's "Impact" block was kept at the end). Cover photo and Phase 1 scope graphic: `st-joseph-ehospital-in-use.webp`, `st-joseph-phase-1-scope.webp`. Summary and card text fixed (they were cut off at "St.").
- CMS: `cms/src/components/items/bullet.json` `text` changed from string (255 max) to text, because the PDFs' bullets are longer. Needs the CMS rebuild before production seeding.
- Test added: each written case study has a WebP cover, no photoNote, a story of 5+ blocks and no placeholder text. 64/64 pass.
- Source typos kept as written: "alsi" (South Sudan), "spent time minimal time" (Cure).
- Kenya Editors' Guild video (`IgWvxfpznls`, "Terry Mochire: IntelliSOFT Consulting is a health IT company..."): user said it cannot go on the team page, so About page. Plan awaiting approval (touches types, about.ts, CMS about-page schema, AboutSections, about page, CSS).

## 2026-11-18: Recognition (About page and project pages)

Asked: show the client's recognitions with their descriptions on About (Option D, list left / full text right), word for word from the client's doc; then add a recognition strip on each related project page.

Done
- `web/src/content/recognitions.ts` (new): the one list of six recognitions (name, year, heading, text), client text verbatim; `[words](url)` marks the links the doc carries. Also `recognitionProjects` (slug -> recognition names) and `recognitionsForProject`.
- About: `RecognitionList.tsx` (client accordion, one open; list left and text right on desktop, text under its title under 760px) used by `Awards` in `AboutSections.tsx`; old `.abt__award*` CSS removed from 16-about, 18-accent, 19-team and replaced by `.abt__recog*` in 16-about.css.
- Home strip (`fallback.ts`) now derives title and year from the same list.
- Project pages: `ProjectRecognition.tsx` + `.precog*` CSS (11-case-studies.css), rendered in `app/work/[slug]/page.tsx` before "More of our work". Pages with a strip: both cervical cancer projects (Compendium), ohs-player (OHS), pharmacovigilance-electronic-reporting-system and newborn-nutrition-digital-adaptation-kit (DPG), digital-health-ecosystem-project and mamas-hub (PATH/Medic DHE), afyaai (Grand Challenges). Principles for Digital Development is organisation-wide, so no project strip.
- `lib/inline-links.tsx` (new): `withLinks`, `paragraphsOf`, shared by both.
- Types: `AboutAward` gained `year`, `heading`. CMS `about/award.json`: `text` is now long text, added `year`, `heading` (CMS image rebuilt).
- Tests: `recognitions.test.ts` (added to `npm test`): 70 pass. Typecheck clean.

Decisions
- Used the longer "2023:" versions for items 4 and 5; the one long paragraph for item 6. Labels in the list are ours (only item 2 had a title in the doc).
- Left out links that are not public or do not answer: Compendium Drive file, Grand Challenges "Read More" doc, AfyaAI doc, and the two intellisoftkenya.com press-release links (domain did not respond). The words "Read the press release", "Read more", "Read More" are dropped with them.
- Kept the doc's own typos ("LMICs  in", "Alliance(DPG)", "recognized" US spelling).

Verified: About desktop (1440) and mobile (375, no horizontal scroll), a click switches the open item; all 8 mapped project pages render the strip, south-sudan-emr does not.

Open
- Home strip tiles now show shortened labels plus year (no longer the old one-line descriptions).
- digitalprinciples.org/endorsers returned 403 to curl (likely bot block); not tested in a browser.
- Production CMS not rebuilt/reseeded/deployed. Nothing committed.
- Resume: `docker compose build cms && docker compose up -d cms`, then `mkdir -p /tmp/seed/images` in the container, copy `seed/content.json` and `web/public/images/.`, run the seed, revalidate twice.

## 2026-11-18: Solution pages to projects (from docs/solution-project-map.html)

Asked: link the solution-to-project relationships I am sure of.

Done
- `web/src/content/solution-catalog.ts`: added project slugs to 27 solution pages (`project` is now exported). Today's links untouched.
- `web/src/content/solution-pages.ts`: the eHospital page's St. Joseph and AIC-Cure cards now link to their case studies; four eHospital projects added (Bahir Dar eye centre, Helium Health, Nextgen, M-TIBA integration), 7 cards in all.
- `web/src/content/solution-pages.test.ts` (added to `npm test`): 73 pass.
- Rule used: added only where the project's own text or title shows that work (checked by keyword against each profile, script in the scratchpad).

Not linked (not sure), for the team to decide
- Lab systems (OpenELIS) and Pharmacy management: neither Mozambique HIE (OpenLDR), Liberia EMR (lab module), Bahir Dar (inventory) nor PSS Insight names OpenELIS or a pharmacy system. Lab page still has no projects; Pharmacy has Liberia only.
- Supervisor applications <- PSI-FHIR (remote supervision of private providers, not CHW supervision); CHW registry systems <- eCHIS; Digital health passports <- Chanjoke (vaccination certificates, no "passport"); OpenHIM <- OpenHIE specification; Cancer registries <- Oncology module and AI cervical surveillance; DHIS2 <- Bahmni indicator reporting; OpenMRS <- Bahmni-SNOMED and OpenMRS Global Goods Rapid Project.
- Doubtful links already live: CHT integrations lists eCHIS V3.0 and Next Generation Supervisor App (neither profile names CHT); OpenHIM deployments lists Kisumu HIE (OpenHIM not named). Left in place.
- Shared Health Records and Digital Health Passports (other than AfyaMoja) unchanged.

Reseeded the local CMS; nothing committed or deployed.

Follow-up (2026-11-18): project pages link back to their solutions. `web/src/lib/project-solutions.ts` (+ test, in `npm test`, 77 pass) works out, from the solution pages (CMS first), which pages list a project; `CaseAside.tsx` shows them as a "Solutions" link list under "Project at a glance" (`.toc--links` in 11-case-studies.css); `app/work/[slug]/page.tsx` passes them in. Nothing to reseed: it follows the solution pages' project lists. Checked on the Liberia EMR page (five solutions).

## 2026-11-19: figures, globe, awards link, and the whole project list synced to the Project Profiles doc

Asked
- Home "Awards & Recognition" links to the About awards section; rename both headings; About award tabs transition smoothly.
- Figures: "70+" projects, "25+" countries; every doc country on the globe (28).
- Client keeps uploading to the Project Profiles doc (id 1Cayq1N0Km-StnBdb9z74lNOyIyO1jkIbobnJ1XR0oJU): rename the projects and update their descriptions to it (client-approved source). "List anything doubtful after the changes."

Done
- `RecognitionStrip.tsx` + `21-home-extras.css`: "See all awards and recognition" link to `/about#awards`. `about.ts`: heading "Awards & Recognition", no eyebrow, intro "70+ projects delivered in 25+ countries".
- `RecognitionList.tsx` + `16-about.css`: the panel fades and slides between tabs (was `hidden`); phone widths use a keyframe; reduced motion respected.
- `fallback.ts`: numbers 25+/70+, 28 globe countries; `globe-reserve.ts` removed; `globe-data.test.ts` checks the doc's country table.
- `web/scripts/project-profiles-parser.mjs` (+ `.test.mjs`, 15 tests, in `npm test`): turns the doc's text export into entries. `web/scripts/sync-project-profiles.mjs` (`npm run sync:profiles`) regenerates `web/src/content/project-profiles.ts` (74 projects; 58 updated, 3 added, none dropped). The 13 hand-built case studies get the doc's wording through `curatedDocText` (laid over in `case-studies.ts`); written case studies (St. Joseph, South Sudan EMR, Cure) keep their own story, with the title and descriptions from the doc.
- `cms/src/components/shared/detail.json`: fact `value` is now `text` (was `string`, 255 limit; the doc's partner lists are longer). Needed a CMS image rebuild: `docker compose up -d --build cms`.

Decisions
- Doc title "OpenCHANJO (formerly ChanjoKE enhancement, so refer to the project as OpenCHANJO)": the editor instruction is dropped.
- Prose under "Countries:" (eHospital sites, PSS Insight video note) becomes a "More detail" story block; the card shows a short place label.
- "N/A" countries are shown as no country; the group header "Data, AI and Advanced Analytics/AI in Health" maps to the site category without the tag.

Verified: typecheck clean, `npm test` 97 pass; reseeded (136 images); /work, OpenCHANJO, South Sudan E-ART Register and LHSS pages read correctly in the browser.

Resume
- Re-sync after the client edits the doc (from the repo root, Git Bash): `cd web && node scripts/sync-project-profiles.mjs` (reads the live doc), then `cd .. && export MSYS_NO_PATHCONV=1 && node scripts/make-seed-json.mjs && docker compose cp seed/content.json cms:/tmp/seed/content.json && docker compose exec -T cms node scripts/seed-from-fallback.js /tmp/seed`, then POST `/api/revalidate` twice. If the CMS container was recreated, first `docker compose exec -T cms mkdir -p /tmp/seed` and `docker compose cp web/public/images cms:/tmp/seed/images`.
- To rebuild the generated file from scratch (so an old edit cannot linger): `git checkout -- web/src/content/project-profiles.ts` then run the sync twice (the second run must report 0 added).
- Nothing committed or deployed. No timesheet written for today yet (written when the user says they are done).

## 2026-11-19 (later): titles, card clamps, header, eCHIS3 article, ministry logos

- Hero titles: `LONG_TITLE = 70` in `web/src/components/work/CaseHero.tsx`; `.whero__title--long`, `.whero__head--solo` in `web/src/styles/11-case-studies.css`.
- Card text clamps: new `web/src/styles/27-card-text.css` (`--card-text-lines: 3`; eyebrows 2 lines, titles 3). Cards use `cardText ?? summary`.
- Header menu switches to the burger at 1200px (`03-header.css`, `25-header-dropdowns.css`, `HeaderShell.tsx`, `NavGroup.tsx`).
- eCHIS3 article: `articles-site.ts` entry `afya-nyumbani-echis3-open-health-stack`, `featuredRank: 1` (others bumped), body now the Google Doc's wording with spelling/spacing fixes only. One sentence in paragraph 2 repaired because the doc's "oftimes" sentence is broken.
- Checklist sheet (id `12HmcKNsRM9FcKotezVH6N2kGlo6SsGmT9asJ8TNcdWc`, export as CSV): "Who we work with" row lists ministries and funders to add. Ten logos added to `web/public/images/partners/` (moh-botswana, bitri, moh-liberia, moh-mozambique, moh-uganda, moh-nigeria, science-for-africa, gates-foundation, cmmb, psi) and registered in the home logo strip in `web/src/content/fallback.ts` (audience pages pick logos by name from that strip; before this the ten names rendered nothing).
- Open: BITRI logo is a soft 400px JPEG from a directory site (bitri.co.bw has a bad TLS certificate); CMMB name in the sheet ("Center for Medical Mobilization Board") may be Catholic Medical Mission Board; row 3 (Hub screenshots, Drive folder) and row 4 (OpenCHANJO, blank) not done.
- Resume: `node scripts/make-seed-json.mjs`, `docker compose cp web/public/images cms:/tmp/seed/`, `docker compose cp seed/content.json cms:/tmp/seed/content.json`, `docker compose exec -T cms node scripts/seed-from-fallback.js /tmp/seed`, then POST `/api/revalidate` twice. Last seed: 145 images. Tests: 97 pass.

## 2026-11-20: product gallery on the "Who we work with" pages

- Asked: better styling and structure for the images on the "Who we work with" pages; Hub screenshots for Development partners; the whole section fitting one viewport. A real mockup was approved first (rule: a mockup is the real page with real assets).
- Built: `web/src/components/audience/ProductGallery.tsx` (client; stage plus caption and numbered thumbnails in a side column, arrow keys, swipeable row under 900px). `Showcase` in `AudienceSections.tsx` uses it, so Development partners and Hospitals both get it. Stage height is capped by `100svh - --reserve` in `web/src/styles/20-work.css`; old `.ashow` rules removed there and in `22-ai-in-health.css`.
- Data: four Hub screenshots (toolbar cropped, WebP) in `web/public/images/work/hub-*.webp` with captions I drafted from the screens (not client text: please confirm). The three Liberia EMR screenshots had their white margin trimmed (originals backed up in the session scratchpad). Showcase items now have `title`, `caption`, `image`; the unused `placeholder` field was removed from the CMS schema (`cms/src/components/items/showcase-item.json`, generated types) and the web types. CMS image rebuilt (`docker compose build cms`).
- Verified: tsc clean, 97 tests pass, both pages at 1440x900 (section 788 and 795px tall) and 375px wide.
- Resume: reseed (see earlier sections) then revalidate twice. Nothing committed or deployed.

## 2026-11-20: menu, hover captions, gallery fades, image audit

Asked: (1) drop the link on the menu's "Who we work with"; (2) remove the lag before the menu closes after a link click; (3) small animations when switching tabs/images; (4) audit every button's hover; (5) enlarge the ministry logos and show name + country on hover; (6) "some images in our work are broken".

Done:
- 1: `HeaderNavLink` type (`web/src/types/content.ts`), `url` optional in `cms/src/components/shared/nav-link.json` (CMS image rebuilt), fallback and Strapi nav reseeded. `NavGroup.tsx` renders a label-only `<a role="button">` when there is no `url`; `SiteHeader.tsx` passes `top` only when `url` exists; `HeaderShell.tsx` selectors are `.navlink`.
- 2: `HeaderShell.tsx` clears the veil/hover state the moment a link is clicked (measured 2 ms); `NavGroup.tsx` `closeOnLink`; `03-header.css` veil fades out in 0.18s.
- 3: `ProductGallery.tsx` + `20-work.css`: crossfade (opacity/scale), stage resize, caption fade, all inside `prefers-reduced-motion: no-preference`.
- 5: `AudienceSections.tsx` `splitCountry`, `.alogos__cap` teal overlay on hover, bigger logos (`20-work.css`).
- 4: audit of every `.btn` variant and the other controls found no contrast or hover defect. The user's specific button was not named; ask them. Candidates: card links change border colour on hover (`.wcard__link`, `.pcard__link`), against the no-border-on-hover rule.
- 6: no image fails to load (84 images over 22 case studies, none with naturalWidth 0). My "blurry upscale" finding was a measuring artefact: with `srcset` width descriptors, `naturalWidth` is divided by the density (3840/1720), so a 1600px image reports 716. The files really are 1600px. Real cause found: `CaseGallery.tsx` slides after the first were `loading=lazy` inside an off-screen track, so Next/click showed an empty frame until they loaded. Fixed with `loading="eager"` on the backdrop and the picture.
- Genuinely small sources (shown upscaled): south-sudan-emr-reports 461x418, south-sudan-emr-appointments 480x398, st-joseph-phase-1-scope 630x148, cure-kenya-* 660px. Ask the client for larger originals.

Verified: tsc clean, 97 tests pass, pane at 1440x900.
Resume: `npx tsc --noEmit` and `npm test` in `web/`; reseed per earlier notes if content changes.

Open: Hub captions are my drafts; hover captions use logo alt text (IGAD has no country); breadcrumb "Who We Work With" still links to `/#audiences`; a dev-only hydration warning on the header logo (`loading` eager vs undefined) predates this batch; nothing committed or deployed.

## 2026-11-20: pre-push audit, pill form fields, Careers CMS fix

- Audit (read-only): build, tsc, 97 tests pass; 121 internal pages crawled (0 bad links, 0 dead anchors); 131 images load; 154 sitemap pages have no sideways scroll at 390px; /api/lead and /api/revalidate behave; no secrets or debug code in the diff.
- Fixed: missing React `key` on home (`web/src/components/sections/FeatureBanner.tsx`, `Fragment key`).
- Form fields now pill (999px) for inputs and dropdowns, message box `var(--radius)` (20px): `08-contact-footer.css`, `09-motion.css` (floating label left 20px), `10-contact-page.css`, `12-audience-pages.css` (label left 24px), `14-scroll-and-large-screens.css`. Verified by computed style on /contact, /book-a-demo, audience page, /insights, /work; floating label checked on the audience form.
- Careers: `web/src/lib/strapi/client.ts` asked Strapi to populate `workImage`, `lifeSlots`, `cta`, which the CMS schema never had, so Strapi returned 400 and the page always used bundled content. Removed the three stale populates; the query now returns 200 and the page is served from Strapi.
- Not done / for the user: `portal.health.go.ke` did not respond; stray `**/transcript-backups/` copies (gitignored, hundreds of MB) in `web/docs`, `web/public/images/work/docs`, `web/src/content/docs`, `web/src/styles/docs`: safe to delete; `docs/stock-photos/` (14MB JPEGs) is untracked, leave out of the commit; production needs SMTP_HOST and LEAD_TO_EMAIL; dead `.contact ...` rules remain in `14-scroll-and-large-screens.css`.
