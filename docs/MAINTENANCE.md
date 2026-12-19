# IntelliSOFT Website: Maintenance Guide

Essentials for running, updating and troubleshooting the site. Short on purpose.

## 1. What this is

| Part | Tech | Folder | Local URL |
|---|---|---|---|
| Website | Next.js 16 (App Router), React 19, TypeScript | `web/` | http://localhost:3200 |
| CMS | Strapi 5 (SQLite locally) | `cms/` | http://localhost:1337/admin |

Strapi holds the **content** (text, images, links, SEO). Next.js holds the **look and behaviour** (layout, animation, tracking). If Strapi is down or empty, the site serves bundled placeholder content (`web/src/content/fallback.ts`), so it never shows an error page.

## 2. Run it locally

```bash
# CMS
cd cms && npm install && npm run develop      # first run: create the admin user in the browser

# Website (second terminal)
cd web && npm install && cp .env.example .env.local && npm run dev
```

Useful checks: `npm run typecheck` and `npm run build` in `web/` (run both before every release).

## 3. Environment variables (`web/.env.local`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site address (canonical URLs, sitemap, share cards) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager ID. Empty = no tracking and no cookie banner |
| `STRAPI_URL` | CMS address, e.g. `http://localhost:1337` |
| `STRAPI_API_TOKEN` | Strapi read-only API token (needed for preview of drafts) |
| `STRAPI_PREVIEW_SECRET` | Shared secret for the Preview button |
| `REVALIDATE_SECRET` | Shared secret for the publish webhook |
| `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Where contact-form enquiries are emailed |

Strapi's own settings live in `cms/.env` (secrets are generated on install; do not reuse them in production).

Never commit `.env*` files. In production set these on the server, not in the repo.

## 4. Editing content (Strapi)

Content Manager → **Single types**:

- **Homepage**: SEO fields and the list of sections (a *dynamic zone*). Reorder sections by dragging; each section is a block with its own fields (hero slides, stats, solutions, partners, testimonials, form copy…).
- **Site setting**: logo, header buttons, menu links, footer columns, address and legal lines.
- **Contact page**: title, intro line, SEO, the map search text (`mapQuery`, e.g. the office name and address), the office details shown under the map (Located in / Address / Phone / Hours) and the form button text. Until it is published the site uses the same text bundled in the code (`web/src/content/fallback.ts`). **Form Fields**: each contact-form field (name, phone, email, organisation, role, country, source, message) can be given its own label, placeholder, dropdown options and hidden switch here; leave an entry out to keep the code default.

- **Case Studies Page**: the copy on the `/work` page (headline, intro, the "Explore our projects" heading, the "Built for real health systems" band and the closing call to action).

**Video and articles on a project page**: a case study can carry **Video URL** (a YouTube link; it is embedded under the story and only loads when a visitor presses play), **Video title** and **Article links** (a title, a URL and an optional source for each long-form article). Fill them in on the projects that have them; a project with none shows no section. **Contact emails**: the Email detail and the RFP email on the *Contact page* take several addresses separated by commas (currently drioba@ and businessdevelopment@); set `LEAD_TO_EMAIL` to the same addresses (comma-separated) so form enquiries reach them too.

**Collection types**: **Case study**. Each one is a card on `/work` and a full page at `/work/<slug>`. Fields, in the order you will meet them:
- *Card and filters:* title, slug (becomes the web address), summary, button label, **eyebrow** (the small tag line, e.g. "Kenya · Immunisation & Interoperability"), **category** (the filter chip it belongs to: use the exact same words on projects that should group together), country, **order** (1 shows first), **featured** (tick for the project shown big at the top of `/work`; tick one) and **illustration** (which small drawing the card shows).
- *Pictures:* **cover** (the photo on the featured card) and **gallery** (the carousel on the story page; one picture shows without arrows). Captions are separate fields. Keep photos about 2000px wide, landscape.
- *Story page:* spotlight title and text (top right of the intro), **facts** ("Project at a glance" rows), the **story** itself, and the sidebar heading and text.
- **Story** is a list of blocks you add and drag into order: *Text section* (a heading and paragraphs; give it a **menu label** to list it under "In this story", and leave it empty to keep it out of the menu), *Info cards* (the FHIR / WHO SMART style pair), *Connection diagram* (the dark panel; tick **highlighted** on the box to show in teal), *Bullet list section* (outcomes) and *Closing statement* (the highlighted quote at the end). Separate paragraphs in a text section with a blank line.

The homepage "Our Work" section is the **Feature banner** in *Homepage → Sections*: its **Section heading**, **Section intro** and **Section CTA** frame the slider, the banner's own fields are the first slide (AI in healthcare) and **More slides** are the other projects (currently Open Health Stack and Disease surveillance). Each slide has arrows and dots; give each its own button link. The three stories other than OpenCHANJO currently contain a clearly marked "Placeholder" section for the client to replace.

**Legal pages** (*Content Manager → Legal page*, one entry per page: the entry with slug `terms-of-use` is shown at `/terms-of-use`). Each has a title, a small eyebrow, an intro, and a list of **Sections** (title and text; a blank line starts a new paragraph). Sections are numbered automatically and the "On this page" list on the left is built from their titles. The text from the design is the client's DRAFT (it says "these draft terms" and that no effective date has been assigned), so it needs legal review and an effective date before launch. The Privacy Policy (`privacy-policy`, at `/privacy-policy`) is the second entry of the same type; a new legal page needs an entry plus a page file like `web/src/app/privacy-policy/page.tsx`.

**Our Work page** (`/work`: *Content Manager → Case Studies Page* for the headline, the "find a comparable project" label, the "Showing … of 50+" figure and the closing call to action with its two buttons; *Case Study* entries for the projects). Each project shows on a card: picture (the **Cover**; without one, a grey block that says a photo is needed, using **Photo note**), where it happened (**Region**, with a flag when **Region code** is KE, BW or SS, otherwise a globe), title, **Card text** (or the summary) and a link. A project with a **Story** opens its own page; one without a story links to "Ask for the project brief" (the contact page) and has no page of its own. The four drop-downs on the page are built from **Filter country / solution / area / partner** on each project, so keep those values spelled the same way. The filter values for the eight projects without a story were inferred from their card text: please confirm them. Page numbers appear once there are more than 12 projects.

**Development Partners page** uses a different order of sections from the other audience pages (challenge, how we help, product in use, partner logos, programme work, FAQ, conversation): the order is the **Section order** field. "Product in use" takes two pictures with captions (grey blocks until the screenshots are supplied). The partner logos are picked by name from the home page's partner strip.

**Team page** (*Content Manager → Team page*, shown at `/team`; the About page's "Meet the whole team" button links here). The page is a list of **Groups** (label, heading, a line about what they do, a white or light-teal background, and standard or large portraits); each group has **Members** (name, role, portrait). A member without a portrait shows their initials on a soft blue tile. Portrait files live in `web/public/images/team/` (WebP, named `first-last.webp`). Names and roles in the bundled copy (`web/src/content/team.ts`) were read from the design: check spellings and roles.

**Careers page** (*Content Manager → Careers page*, shown at `/careers`). The hero, the three "why work here" reasons and the "Open roles" block are editable. Vacancies are not listed on the site: the "View open roles" button (in the hero and under "Open roles") links to the external careers portal. Paste the portal address in **CTA URL**; until it is set, both buttons stay hidden. The About page's "Explore careers" button links here.

**Menu drop-downs** (*Content Manager → Site Setting → Navigation*). Each menu link can have **Children**: the pages listed in its drop-down. The link itself still goes to its own address. Leave Children empty for a plain link. On a phone the drop-down opens under the link when the arrow is tapped.

**About page** (*Content Manager → About page*, shown at `/about`). Every block is editable: the hero (heading, intro, photo), the story (the blank line between paragraphs starts a new one), mission and vision, the six values (white cards that turn teal when hovered), the "Why IntelliSOFT" points, the founder, the leadership cards, the awards row and the closing call to action. Portraits show a soft "to be supplied" placeholder until a photo is added to the person; an award with **Featured** is the wide card and takes a logo image. The founder and the leadership team come from `web/src/content/about.ts` until the page is filled in Strapi: the photos are in `web/public/images/team/` (WebP, named `first-last.webp`) and each person is a name and a photo path. Titles and biographies are not set yet; add them (or upload the photos in Strapi) when you have them. "Explore careers" currently points to /contact until a careers page exists. Empty entry: the bundled copy in `web/src/content/about.ts` is used.

**Solutions page** (*Content Manager → Solutions page*, shown at `/solutions`). The hero text, the five **Layers** (name, icon, heading, intro and the **What we do** list of solutions, each with a **URL** to its own page, for example `/solutions/offline-emr`, the **Learn More URL** (the button is hidden until it is filled in) and the featured work: title lines, category, link) and the "Find the right solution" cards are all editable. A solution with no URL shows as plain text; the projects of each solution are shown on its own page. A layer with a **Featured image** shows the photo; a layer without one shows the dark "conceptual information flow" card built from its **Flow steps** (three steps, the middle one highlighted). The order of the layers is the order in the list. Empty entry: the site uses the bundled copy in `web/src/content/solutions.ts`. The photos there are stand-ins until the client supplies theirs.

**Solution pages** (*Content Manager → Solution page*, one entry per page, shown at `/solutions/<slug>`). There are two kinds of page. A **category page** (one per layer: `community-health`, `facility-systems`, `health-information-exchange`, `national-systems`, `policy-advisory`; Community Health is the template) explains the category and lists its solutions as cards in **Solutions** (each with a **URL** to the solution's page), then shows its projects. A **solution page** (the eHospital page is the template) is one solution, with its own projects; set **Parent title** and **Parent URL** to show its category in the breadcrumb. Every solution listed on `/solutions` has a solution page; the ones other than Community Health Information Systems, eHospital and the category pages are first drafts in `web/src/content/solution-catalog.ts`, to be reviewed; a section appears only when it has content, so leave a field empty to hide it. "What we deliver" shows plain labels when no card has text, and full cards when the cards have text. A project card shows its link only when **URL** is filled in. A project card is added in the page's **Projects** list, and links to the case study through its **URL** (for example `/work/nphiis`). Still to supply: the eHospital product sheet (the "Download the product sheet" buttons are left out until the file exists) and real project photos (the cards show a pale block until a picture is added).

**Insights** (*Content Manager → Article*, one entry per story, listed at `/insights`). Set the type (News, Article or Event), topic, country and date; the date decides the sort order. Fill `featuredRank` 1 to 5 on the stories for the top block: 1 is the large story, 2 to 5 form the Latest list. A story gets its own page at `/insights/<slug>` only once it has body text: add blocks (heading, text, quote, stat, image, button). Headings feed the "On this page" list. The words around the list are in *Insights page*. The newsletter boxes email the lead inbox until a mailing-list service is connected.

**Who we work with pages** (*Content Manager → Audience page*, one entry per page, shown at `/who-we-work-with/<slug>`). Each of the four cards in the homepage "Who We Work With" section opens one of them: set the card's **URL** (for example `/who-we-work-with/hospitals-and-healthcare-providers`). If it is left empty the site uses the default page for that card title.
- A page is a set of fixed sections: **hero** (choose a layout: *photo*, *network* or *flow*), **challenge**, **lens** (copy plus the dark "information journey" steps), **help** (icon cards; the icon is picked from a fixed list), **outcomes**, **cases**, **working**, **faq** and **conversation**, plus the message-box label and the note under the form.
- **Related cases** picks existing case studies and gives each a "why this is relevant" line. Edit the project itself under *Case study*.
- The Hospitals and Ministries pages are transcribed from the designs. The Researchers page (after its challenge section) and the whole Development Partners page are **draft copy for the client to review**. Stand-in photos are marked "Illustrative image" until real ones are supplied.
- The copy states design aims, never results or numbers. Keep it that way unless the client supplies evidence.

**Where We Work map** (homepage section *Locations map*, after "Our Numbers"). The map is drawn in code, not uploaded as an image, so nothing needs exporting or compressing.
- Each **location** is a country with an active project. Enter its name and its two-letter **country code** (KE, BW, HT...) and the dot is placed automatically. Tick **headquarters** on one (the dot is highlighted and its card shows first).
- The card shown beside a dot uses that location's **eyebrow**, **text**, **address** (a new line starts a new line) and **link**. Countries with only a name show a short card.
- The **legend** and the "10+ African Countries / 15+ Years" box are text fields on the same section.
- The country list in the starter content is a **placeholder** copied from the design: confirm the real countries with the client.
- The map shapes live in `web/src/content/world-map.ts`, generated from open Natural Earth data by `scripts/make-world-map.mjs` (run `npm install` in `scripts/` once). Re-run it only to change the crop or the region colours' grouping; the colours themselves are in `globals.css` (`.wmap__region--*`).

Rules of thumb:
- **Save** keeps a draft. **Publish** makes it live. The site only shows published content.
- Every image needs **alt text** (accessibility + SEO). Decorative images may leave it empty.
- SEO: title ≤ 70 characters, description ≤ 170.
- Icons for "Who we work with" and the AI banner are chosen from a fixed list (hospital, globe, records, handshake, ai). New icons need a developer.
- Placeholder copy, testimonials and partner names are still to be replaced with client-approved content.
- Menu and footer links that point to a section of the homepage must start with `/#` (for example `/#solutions`), not `#`, so they also work from the Contact page. Link the header buttons to `/contact`.
- The opening hours on the Contact page are a placeholder to confirm with the client.

### Making a change appear
Published content refreshes within an hour automatically. For instant updates, add a Strapi webhook (Settings → Webhooks) on *Entry publish/unpublish/update* pointing to `https://<site>/api/revalidate` with header `x-revalidate-secret: <REVALIDATE_SECRET>`.

### Preview drafts
Visit `https://<site>/api/preview?secret=<STRAPI_PREVIEW_SECRET>&path=/`. Draft mode stays on for that browser session.

## 5. Analytics and tracking

All tracking goes through **Google Tag Manager** (`NEXT_PUBLIC_GTM_ID`). The code only pushes events to the `dataLayer`; GA4, ads pixels and anything else are configured **inside GTM**, not in code.

One-time GTM setup:
1. Create a GA4 property and note the Measurement ID.
2. In GTM add a *Google tag* with that ID and **turn off automatic page_view** (the site sends its own `page_view` on every route change).
3. Add a GA4 event tag per event below using Custom Event triggers with the same names.
4. Mark `lead_created` as a **key event** in GA4.
5. Use GTM Preview mode to confirm events arrive.

Events sent (defined in `web/src/lib/analytics/events.ts`):

| Event | When |
|---|---|
| `page_view` | Every page / route change |
| `cta_click`, `nav_click`, `case_study_click` | Buttons and links (automatic via data attributes) |
| `carousel_change` | User changes hero or solutions slide |
| `form_view`, `form_start`, `form_submit`, `lead_created` | Contact form lifecycle |
| `video_start`, `video_complete` | AI video modal |
| `outbound_click`, `download` | Links to other sites / files (automatic) |
| `consent_update` | Visitor answers the cookie banner |

**Adding an event:** add it to `events.ts`, then call `track("event_name", {...})` from a client component. Nothing else is needed.

**Consent:** all storage is *denied by default* (EU/Africa audience). The banner grants or denies analytics and ad storage via Google Consent Mode v2; the choice is remembered in the browser.

**Attribution:** UTM parameters, ad click IDs (gclid, fbclid, msclkid, ttclid, li_fat_id), landing page and referrer are saved in first-party cookies for 90 days (first and last touch) and attached to every contact-form email. Use UTM-tagged links in campaigns.

## 6. Contact form and Contact page

The form lives in one component, `web/src/components/forms/EnquiryForm.tsx`, used on `/contact` (`form_id: contact_page`). The homepage ends with the shared closing call to action, which links to `/contact`. On the Contact page the map is a placeholder drawing until the visitor clicks **Load interactive map** (Google Maps sets cookies, so it is not loaded automatically).

The Contact page text (headings, the four detail cards, the RFP block and the FAQ list) is all editable in the Strapi **Contact Page** entry; empty fields use the bundled copy. The form's dropdown options live in `web/src/content/contact-options.ts`. Full details: `PROJECT-HANDBOOK.md` section 16.

Submissions post to `/api/lead`, which emails `LEAD_TO_EMAIL` via SMTP (reply-to is the visitor). It has a hidden spam trap and a basic rate limit (5 per 10 minutes per IP). If SMTP is not configured: in development the enquiry is printed to the terminal; in production the form shows an error, so **configure SMTP before launch**. When a CRM is chosen, change only `web/src/app/api/lead/route.ts`.

## 7. Images (rule: always WebP, small, no visible quality loss)

Every image on the site is a WebP. To add or replace one in the code (`web/public/images/`), convert it with the project script from the `web` folder:

```
node scripts/optimize-images.mjs <original.jpg> public/images/<name>.webp            # photos
node scripts/optimize-images.mjs <logo.png> public/images/partners/<name>.webp --logo --clear-white --trim --box 340x104   # partner logos
```

Photos are saved at quality 80, capped at 2000px wide, and the script prints the file-size saving and a quality score (PSNR; above about 38 dB is indistinguishable from the original). For partner logos, `--clear-white` removes a white background, `--trim` crops empty margins (so every logo fills its slot evenly) and `--box 340x104` fits it to twice the size it is shown at, so it stays sharp on retina screens (small sources are enlarged with a high-quality filter, never more than 2.5x; enlarging cannot add detail, so a larger original is always better). Logos are saved near-lossless: crisp edges, exact transparency, visually identical to lossless. Typical result: 60–70% smaller than the original.

Partner logos live in `web/public/images/partners/` and are listed in the **We are Trusted By** section in Strapi (or `web/src/content/fallback.ts` until then). The logo strip scrolls at a steady speed however many partners there are.

The **AI in healthcare** banner is a slider: the section's own fields are the first slide, and **More slides** (in Strapi) adds the other projects to lead with, each with a heading, text, icon, button, photo and an optional video. It advances by itself every 7 seconds and has dots and a pause button. A slide with no video link shows no play button. The video accepts a YouTube link (set in that section in Strapi) or a direct video file. YouTube loads only when a visitor presses play. Currently it points at the only video on intellisoftkenya.com (a community health volunteers story), as a placeholder.

The **Who we work with** collage cuts one photo into pill shapes, so upload a **wide photo about 1500 x 844px (16:9)**. The design places it so the sign, the man, the monitor and the hand fall in the pills; a different photo needs its position adjusted in `web/src/components/ui/PillCollage.tsx` (the `PHOTO` constant).

Images uploaded in Strapi can be any format: the site resizes them and delivers WebP (quality 85) automatically. Still upload sensibly sized originals (hero images about 2000px wide, cards about 800px wide, logos about 600px wide). Files in `web/public` are served exactly as they are (see `web/src/components/ui/SiteImage.tsx`), which is why they must be converted before they are added.

## 7a. Language toggle (English / French)

The EN/FR pill in the header (`web/src/components/layout/LanguageToggle.tsx`) drives Google's free "Website Translator" widget, mounted once in the root layout (`web/src/components/layout/GoogleTranslate.tsx`). Switching sets the `googtrans` cookie and reloads the page; Google's script then machine-translates the rendered English page into French client-side. Google's own banner, tooltip and highlight styling are hidden via CSS (`web/src/styles/28-language-toggle.css`) so only our pill shows.

This was the client's explicit choice (fast to add, no content to maintain). Trade-offs to flag before launch:
- Translation quality is machine-generated and uneven on technical health/IT terms; it is not reviewed by a human translator.
- **Google's widget does not reliably initialize on `localhost`** (the language list fails to populate even though the script loads) — this is a known limitation of the widget, not a bug in this code. It must be tested on the real domain (`beta.intellisoftkenya.com` or production), not in local dev.
- The CSP in `web/next.config.ts` allows `translate.google.com` / `translate.googleapis.com` / `fonts.gstatic.com` — needed for the widget to load and run at all.

**Recommendation for later:** if French becomes a priority rather than a nice-to-have, replace this with proper i18n (e.g. `next-intl`) and professionally translated copy. That gives accurate technical terminology, no Google branding/banner, and control over which fields are translated — at the cost of translating and maintaining every page's content in both languages going forward.

## 8. Common tasks

| Task | Where |
|---|---|
| Change colours / fonts / spacing | `web/src/app/globals.css` (tokens at the top of the file) |
| Edit a section's layout or behaviour | `web/src/components/sections/` |
| Add a new section type | 1) new component in `sections/`; 2) type in `web/src/types/content.ts`; 3) case in `SectionRenderer.tsx`; 4) matching component JSON in `cms/src/components/sections/` and add it to the Homepage dynamic zone |
| Change header/footer | `web/src/components/layout/` |
| Add pages | Create a route under `web/src/app/` (see `app/contact/page.tsx` as the model: Strapi single type + bundled fallback + metadata + schema); add it to `sitemap.ts` |
| Fallback copy | `web/src/content/fallback.ts` |

## 9. SEO and performance checklist

- Each page sets title, description, canonical and social-share data from Strapi SEO fields.
- `/sitemap.xml` and `/robots.txt` are generated automatically (`/api/` is excluded).
- Organization structured data is included on the homepage.
- Images use Next's optimiser; hero image loads with priority, others lazily.
- Animations respect the visitor's "reduce motion" setting.
- Before launch: set `NEXT_PUBLIC_SITE_URL`, run `npm run build`, check Lighthouse (mobile) and the GTM preview.

## 10. Deployment (to be confirmed: DigitalOcean droplet)

The project runs in Docker (website + CMS with one command). The step-by-step guide, including the server notes, is in `docs/DOCKER.md`. The notes below describe the alternative of running Node directly.

Typical setup: Node 20+ LTS, `npm run build && npm run start` for each app behind Nginx with HTTPS, managed by pm2 or systemd. Strapi should move from SQLite to PostgreSQL and use persistent storage (or object storage) for uploads. Back up the database and the `public/uploads` folder regularly.

If `web` is deployed as a Next.js **standalone** build (pm2/systemd running `.next/standalone/server.js` directly, instead of `npm run start`), the standalone server changes its working directory to `.next/standalone/` before reading env files, so it never sees `web/.env` on its own. `web/package.json`'s `postbuild` script copies `.env` into `.next/standalone/.env` automatically after every `npm run build`; if that copy is ever missing after a rebuild (e.g. `REVALIDATE_SECRET` suddenly returns 401), re-run it manually: `cp -f web/.env web/.next/standalone/.env && pm2 restart web`.

Nginx must route `/api/lead`, `/api/preview` and `/api/revalidate` to the Next.js app (port 3200), not to Strapi — the CMS's blanket `location /api { proxy_pass http://127.0.0.1:1337; }` block otherwise swallows these too, since Strapi also serves everything else under `/api`. Add exact-match `location = /api/...` blocks for the three Next.js routes above the blanket `/api` block in the Nginx server config.

### Production as deployed (intellisoftkenya.com, live since 19 Dec 2026)

- **One Linode server** (Ubuntu 24.04) serves `intellisoftkenya.com`, `www.intellisoftkenya.com` and `beta.intellisoftkenya.com`. Nginx terminates HTTPS with one Let's Encrypt certificate covering all three names (auto-renewed by certbot) and redirects `www` to the bare domain.
- **Website**: pm2 app `web` (user `creatives`) runs `.next/standalone/server.js` on port 3200. After changing anything in `web/.env`, rebuild (`npm run build` in `web/`, whose `postbuild` copies `.env`, static files and `public/` into the standalone folder), then `pm2 restart web`. Variables read only at run time (the SMTP and `LEAD_*` settings) need just the `.env` copy and a restart.
- **CMS**: Strapi runs as the systemd service `strapi.service` (`systemctl restart strapi`), **not** under pm2. The database is **MariaDB** (`DATABASE_CLIENT=mysql`), not SQLite. `cms/.env` sets `PUBLIC_URL=https://intellisoftkenya.com` and `CORS_ORIGINS` (the bare domain, `www` and `beta`).
- **Search engines**: `ALLOW_INDEXING=true` is set in production `web/.env`; it is read at build time, so rebuild after changing it.
- **Contact form email**: sent through the Google Workspace SMTP relay (`SMTP_HOST=smtp-relay.gmail.com`, port 587, TLS required, no username or password). The relay accepts mail only from the server's IP address, configured in Google Admin > Apps > Gmail > Routing > SMTP relay service. Sender: `website@intellisoftkenya.com` (a Google Group). Enquiries go to `LEAD_TO_EMAIL`; "Who we work with" forms go to `LEAD_AUDIENCE_EMAIL`. If the server moves to a new IP address, update the relay rule first.
- **Backups**: nightly at 05:30 Nairobi time to Linode Object Storage (bucket `icl-website-backups`, Washington DC), kept 35 days: database, CMS uploads, server config, and an encrypted bundle of the `.env` files and certificates. Scripts, install steps and restore steps are in `scripts/backup/README.md`.
- **Old WordPress URLs**: 301 redirects to their new pages live in Nginx, in `/etc/nginx/conf.d/icl-legacy-redirects.conf` (a `map` of old path to new path) and `/etc/nginx/snippets/icl-legacy.conf` (included in the HTTPS server block). Add a line to the map when an old link turns up in Search Console as "Not found".

## 11. Troubleshooting

| Symptom | Likely cause |
|---|---|
| Site shows placeholder content | Strapi unreachable, empty, or required fields (e.g. images) missing so it is not published. Check the terminal for `[strapi] falling back…` |
| Edits not showing | Not published, or cache window; trigger the webhook / wait up to an hour |
| Images missing | `STRAPI_URL` wrong, or the CMS address is not reachable from the website server |
| No events in GA4 | `NEXT_PUBLIC_GTM_ID` empty, consent declined, or GTM tags not published |
| Form errors in production | SMTP variables missing or wrong; check server logs for `[lead]` |
| `[lead] send failed: ... 421-4.7.0 Try again later (EHLO)` | The SMTP greeting name is not a full domain name. Set `SMTP_HELO_NAME` (or a correct `NEXT_PUBLIC_SITE_URL`) and rebuild; with Google's relay, also check the server IP is still allowed |
| `npm install` fails in `cms/` with `EALLOWSCRIPTS` | Run `npm install` from inside `cms/` rather than through the Strapi installer |
| Strapi: `unable to open database file` | `cms/.env` needs `DATABASE_FILENAME=.tmp/data.db` and the `cms/.tmp` folder must exist |
| Strapi (Windows): `Failed to load native binding` | SWC cannot use its default cache folder. Set `SWC_NATIVE_BINDING_CACHE` to a **short** existing path (e.g. `C:\Users\<you>\swc-c`) before `npm run develop` |
