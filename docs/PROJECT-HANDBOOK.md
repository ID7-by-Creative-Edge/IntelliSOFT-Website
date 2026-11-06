# IntelliSOFT Website: Project Handbook

*Draft for later conversion (Word / PDF). Last updated: 8 October 2026.*

This is the single reference for how the website is built, how it is run, how it will be hosted, and what is still open.
It summarises and links to the two operational guides already in the repository:

- `docs/MAINTENANCE.md`: day-to-day running, editing content, analytics, images, troubleshooting.
- `docs/DOCKER.md`: running the website and the CMS in Docker, step by step.

> **No secrets in this file.** Passwords, API tokens, `.env` contents and private keys must never be written into
> this document, the repository or a chat.

---

## 1. Overview

IntelliSOFT is a Kenyan digital health consultancy. The website presents its services, case studies and contact
details, and sends enquiries to a mailbox.

| Part | Technology | Where it lives (planned) |
|---|---|---|
| Website (front end) | Next.js 16 (App Router), React 19, TypeScript | Vercel |
| Content management | Strapi 5 (Node, SQLite to start) | DigitalOcean droplet (Docker) |
| Code | Git, GitHub | GitHub (private repository, name to be confirmed) |
| Analytics | Google Tag Manager and GA4 only | Loaded by the site, consent-gated |
| Contact form | Emails the enquiry over SMTP (no CRM) | Vercel function |

```
Visitor's browser
      |
      v
  Vercel  ---- website (Next.js) ----+
                                     |  reads published content (HTTPS, read-only API token)
                                     v
                       DigitalOcean droplet
                       Caddy (HTTPS) -> Strapi CMS (Docker) -> database + uploads volumes
                                     ^
                                     |  editors log in to the CMS admin
```

The site keeps working if the CMS is unreachable: it falls back to the starter content bundled in the code
(`web/src/content`). This is deliberate, but it can hide a problem, so check the server logs for the message
`using bundled content`.

---

## 2. Decisions already made

| Topic | Decision |
|---|---|
| Typeface | Plus Jakarta Sans |
| Cookie consent | Denied by default (EU and Africa) |
| Leads | Emailed over SMTP, no CRM |
| Analytics | Google Tag Manager and GA4 only |
| Images | Every image is WebP, small file, no visible quality loss |
| Buttons | No black-background buttons; the dark variant is the brand teal `#00617d` |
| Content | Placeholder copy until the client supplies the real text and photos |
| Design fixes | Apply fixes without moving away from the supplied designs |
| Documentation | Kept in `docs/` |
| Hosting plan | Website on Vercel, Strapi on a DigitalOcean droplet |

---

## 3. Repository layout

```
intellisoft/
  web/                  Next.js website  (http://localhost:3200)
    src/app/            Pages and routes (see section 4)
    src/components/     UI building blocks, grouped by area
    src/content/        Starter content used when the CMS is unreachable
    src/lib/            CMS client, SEO, analytics helpers
    public/images/      Site images (already converted to WebP)
    scripts/            Image converter (optimize-images.mjs)
  cms/                  Strapi 5 CMS  (http://localhost:1337/admin)
    src/api/            Content types
    src/components/     Reusable field groups and homepage sections
    src/index.ts        Makes published content publicly readable
    config/             Server, database, upload rules
  scripts/              Developer tools (secrets, seed file, world map generator)
  docs/                 Guides (this handbook, MAINTENANCE, DOCKER)
  docker-compose.yml    Runs the website and CMS together
  .env.example          Website settings template
  cms/.env.example      CMS secrets template
```

---

## 4. Pages and routes

| Route | Page | Content source |
|---|---|---|
| `/` | Homepage (hero, numbers, Where We Work map, challenge, solutions, audiences, partners, video banner, case studies, testimonials, closing call to action) | CMS "Homepage" |
| `/terms-of-use`, `/privacy-policy` | Terms of Use and Privacy Policy (draft text from the client, both need legal review), one shared layout | CMS "Legal page" (one entry per page, by slug) |
| `/team` | Our team: senior management, corporate services, engineering and design, business analysis, project delivery | CMS "Team page" |
| `/careers` | Careers: why work here, and a button to the external careers portal (no vacancies listed here) | CMS "Careers page" |
| `/about` | About: story since 2008, mission and vision, values, why IntelliSOFT, founder and leadership slots, awards | CMS "About page" |
| `/solutions` | Our Solutions: five layers (community health, facility systems, health information exchange, national systems, policy and advisory), each with what we do (every item a link to its solution page) and featured work, then "Find the right solution" | CMS "Solutions page" |
| `/work` | Case studies list | CMS "Case studies page" and "Case study" |
| `/work/[slug]` | A single case study | CMS "Case study" |
| `/who-we-work-with/[slug]` | The four audience pages (Hospitals, Ministries, Researchers, Development Partners). All four are live: the list `APPROVED_AUDIENCE_PAGES` in `web/src/lib/features.ts` decides which show (a slug missing from it gives a 404 unless `SHOW_AUDIENCE_PAGES` is `true`, see section 8). Each page lists its sections in the **Section order** field | CMS "Audience page" |
| `/solutions/[slug]` | Category pages (one per layer, e.g. `community-health`, `facility-systems`; the page lists the layer's solutions) and solution pages (one per solution listed on `/solutions`, 33; `ehospital` is the template). 38 pages in all. Hero, then only the sections that have content: the problem, what we deliver, implementation steps, projects, staff quotes, questions, closing band. The solution links on `/solutions` point here, and the projects for each solution are shown here | CMS "Solution page" |
| `/insights` | News, articles and event recaps: featured story and a Latest list, a filter bar (type, search, topic, country, sort), the list with Load more, publications, and a newsletter band | CMS "Article" and "Insights page" |
| `/insights/[slug]` | A single article: header, picture, an On this page list, the text, tags, author, Keep reading and a newsletter band. Only articles with body text get a page (others show in the list without a link) | CMS "Article" |
| `/ai-in-health` | AI in Health: hero with demo video, how we build AI, projects, questions | CMS "AI Health Page" |
| `/contact` | Contact page with form and map | CMS "Contact page" |
| `/api/lead` | Receives the enquiry form and emails it | SMTP settings |
| `/api/revalidate` | Strapi webhook target; refreshes cached content | `REVALIDATE_SECRET` |
| `/api/preview` | Draft preview | `STRAPI_PREVIEW_SECRET` |
| `/sitemap.xml`, `/robots.txt` | Search engine files | Generated |

New case studies and audience pages created in Strapi get their own page and a sitemap entry automatically.
Entirely new layouts or new homepage section types need a developer (code plus a CMS content type).

---

## 5. Content model (Strapi)

| Content type | Kind | Notes |
|---|---|---|
| Site settings | Single | Logo, header buttons, menu, footer columns |
| Homepage | Single | A list of sections: hero slider, stats, locations map, problem cards, solutions, audiences, logo strip, feature banner (the "Our Work" slider), testimonials, closing call to action |
| Contact page | Single | Heading, details, map query, form labels |
| Case studies page | Single | Copy for `/work` |
| Case study | Collection | Cover, gallery, facts, story blocks, SEO |
| Audience page | Collection | Hero (3 layouts), challenge, lens, help, outcomes, cases, working together, FAQ, conversation |
| Solution page | Collection | Hero, problem, what we deliver, steps, projects, quotes, FAQs, closing band (every section after the hero is optional) |
| Article | Collection | Title, type (News, Article, Event), topic, country, date, summary, picture and a body made of blocks (heading, text, quote, stat, image, button). `featuredRank` 1 to 5 picks the featured story and the Latest list |
| Insights page | Single | The words around the list: heading, intro, publications and the two newsletter bands |

Rules the CMS enforces:

- SEO title at most 70 characters; SEO description at most 170.
- SVG uploads are refused (security). Use PNG, JPG or WebP. This is why the testimonial avatars are still empty.
- Every image needs alt text (decorative images may leave it empty).
- Draft and publish: the website only shows **published** content.
- Menu and footer links to a homepage section must start with `/#`, for example `/#solutions`.

The "Where We Work" map needs only a country name and a two-letter country code per dot. The map shapes are generated
by `scripts/make-world-map.mjs` into `web/src/content/world-map.ts`.

---

## 6. Design conventions (so new work matches)

- Panels: brand-teal intro panels with a drifting pattern, pale `#edf5f6` panels, rounded white cards.
- Tokens: brand `#00617d`, ink `#0c3b47`, mist `#edf5f6`, edge `#d9e6e9`, muted `#5f7076`.
- Motion: one spring easing across the site; scroll reveals; rolling button labels; arrows nudge on hover. Respect
  reduced-motion settings everywhere.
- Text size: a global text scale is applied (`--ts`); keep new text sizes consistent with it.
- Layout widths follow the 1920px designs and scale down; check phone, tablet and desktop.
- Large desktops: from 1440px up, every page uses the same wide column (content up to 1744px, then centred). The home and
  contact pages grow with a single scale factor, `--lg` (1 up to 1439px; 1.07 at 1600px, 1.15 at 1760px, 1.26 from
  1920px, then held). Write new sizes for those pages as `calc(Npx * var(--ts) * var(--lg))`; the "large desktops"
  block at the end of `globals.css` has the rules. Below 1440px `--lg` is 1, so nothing changes on laptops, tablets or
  phones. The home hero fills the screen height from 1440px up. Header pill: up to 1824px wide.
- Images: always WebP. Files in `web/public/images` are pre-converted: run `node scripts/optimize-images.mjs` from the
  `web` folder for new ones (usage in `docs/MAINTENANCE.md`, section 7). CMS uploads are converted to WebP by the
  website's image optimiser.
- Site icons are the one exception: the browser tab icon (`web/src/app/favicon.ico`, `icon.png`) and the iPhone
  home-screen icon (`apple-icon.png`) must be ICO / PNG because browsers do not accept WebP for them. They are built from
  the logo mark (the cross and figure) on a white tile by `node scripts/make-icons.mjs "<logo.png>"` (run from `web`;
  needs the high-resolution logo with a transparent background). Next.js finds the three files by name and adds the
  `<link>` tags itself. Re-run the script if the logo changes. Browsers cache favicons for a long time, so a new icon can
  take a while to show on a machine that has already visited the site.

---

## 7. Running it on a laptop

Full steps are in `docs/DOCKER.md`. In short:

1. Install Docker Desktop and start it.
2. Create `cms/.env` (`copy cms\.env.example cms\.env`, then `node scripts/make-secrets.mjs` and paste its lines in).
3. Create `.env` (`copy .env.example .env`). Everything in it is optional to start.
4. `docker compose up -d --build`
5. Open http://localhost:1337/admin, create the first admin account.
6. Load the starter content (once; commands in `docs/DOCKER.md`, "Fill the CMS with the starting content").
7. Open http://localhost:3200

Useful facts:

- The website is on port **3200**, the CMS on **1337**.
- The CMS database and uploads live in Docker volumes `cms-data` and `cms-uploads`. They are **not** in git.
- The Compose project name is fixed to `intellisoft`, so the volumes keep their names whichever folder you run from.
- The website caches CMS content for an hour. After re-seeding, recreate the web container to see changes straight
  away: `docker compose up -d --force-recreate web`.
- In Git Bash on Windows, put `export MSYS_NO_PATHCONV=1` before Docker commands that contain Linux paths such as
  `/tmp/seed`, or the path is rewritten and the command fails.

---

## 8. Environment variables

### Website (Vercel, or `.env` in Docker)

| Variable | Needed | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | The public address of the site (used for links, sitemap, SEO). Baked in at build time. |
| `NEXT_PUBLIC_GTM_ID` | No | Google Tag Manager id. Empty switches tracking off. Baked in at build time. |
| `STRAPI_URL` | When the CMS exists | The CMS address, for example `https://cms.example.com`. Must be set **at build time** (it controls which image host is allowed) and at run time. |
| `STRAPI_API_TOKEN` | Recommended | A new read-only token from CMS Settings, API Tokens. Needed for draft preview. |
| `STRAPI_PREVIEW_SECRET` | For preview | Protects the draft preview route. |
| `REVALIDATE_SECRET` | For instant updates | Shared secret for the Strapi webhook (header `x-revalidate-secret`). |
| `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` | For the form | Where enquiries go and who they appear from. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | For the form | Mail server. Without them the form returns an error in production. |
| `ALLOW_INDEXING` | At launch | Set to `true` only on the live site. Anything else (including unset) keeps the whole site out of search engines: `noindex` on every page, a blocking `robots.txt` and an `X-Robots-Tag` header. Read at build time, so redeploy after changing it. |
| `SHOW_AUDIENCE_PAGES` | When approved | Set to `true` to show the four "Who we work with" pages. Unset (the default) hides them: the four home-page cards do not link anywhere, the pages return "not found" (so the address does not work either) and they are left out of the sitemap. To keep working on them locally, add `SHOW_AUDIENCE_PAGES=true` to `web/.env.local`. On Vercel add it as an environment variable and redeploy. The code is in `web/src/lib/features.ts`. |

### CMS (`cms/.env` on the droplet)

Production only (all off unless set, so a laptop is unaffected): `PUBLIC_URL` (the CMS address, for example
`https://cms.example.com`, no trailing slash), `PROXY=true` (trust the reverse proxy in front of the CMS) and
`CORS_ORIGINS` (website address(es) allowed to call the API from a browser, comma separated).

Always: `HOST`, `PORT`, `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`,
`ENCRYPTION_KEY`. Generate fresh random values on the server with `node scripts/make-secrets.mjs`. Never reuse the
example values and never commit this file.

---

## 9. Hosting plan: Vercel (website) and a droplet (CMS)

Do the website first. It works on its own with the bundled starter content, so a live link does not wait for the CMS.

### Phase A: GitHub

| Step | Status |
|---|---|
| Decide the repository name and the owner | Decided: `ID7-by-Creative-Edge/IntelliSOFT-Website`, one repository holding the website (`web`), the CMS (`cms`), Docker setup, scripts and docs |
| Confirm the repository is **private** | Decided: private |
| Confirm no secrets are tracked (`.env`, `cms/.env`, `web/.env.local`, `cms/.tmp`, `cms/public/uploads`) | Done: scanned before the first commit; none tracked |
| Secret scan before the first commit | Done (nothing secret-looking; only placeholder values in the `.env.example` files) |
| First commit and push | Done |

Note on ownership. The repository was created in the organisation `Creative-Edge-Limited` and then **moved to the
personal GitHub account `ID7-by-Creative-Edge`** (on 8 October 2026), because Vercel's free Hobby plan refuses to deploy a
private repository owned by an organisation ("requires a Vercel Pro plan"). The Vercel account is signed in with that
GitHub account, so it can import the repository directly. `Patrick-Ngige` keeps push access. To bring the repository back
under the organisation later, upgrade Vercel to Pro, install Vercel's GitHub app on the organisation, and transfer the
repository back (GitHub keeps the history and redirects the old address). Vercel's GitHub app is already installed on
`Creative-Edge-Limited` for the old location and can be removed under the organisation's installed apps if not needed.

A single repository (not separate website and CMS repositories) keeps CMS structure changes and the website code that
uses them in step; Vercel is pointed at the `web` folder and the droplet runs the `cms` service.

Hobby plan terms: Vercel's free plan is meant for personal, non-commercial use. A company website should move to a paid
Pro plan before launch.

**Who may push so that Vercel deploys (Hobby plan).** Vercel only deploys a commit whose **author** is the owner of the
Vercel team, which here is the GitHub account `ID7-by-Creative-Edge`. A commit authored by anyone else (even a
collaborator with write access) is marked "Blocked" ("the commit author did not have contributing access") and nothing
goes live. The workaround in use: this repository's git identity is set to that account's private GitHub address, so
commits made here are authored as it, while the push itself can still be made with the `Patrick-Ngige` login:

```
git config user.name  "Creative Edge"
git config user.email "115155162+ID7-by-Creative-Edge@users.noreply.github.com"
```

This is a per-repository setting (not global) and it has to be repeated on every new clone. Commits authored under any
other name or address (for example commits `3f68ea6` and `2de7514`) show as Blocked in Vercel and do not deploy; their
changes went live with the next accepted commit. The permanent fix is Vercel Pro with each developer added as a team
member, after which each person can commit under their own name.

### Phase B: Vercel (live link): DONE

Live address: **https://intellisoft-website.vercel.app** (Vercel project `intellisoft-website` in the team "iD7 - Creative
Edge"; every push to `main` deploys automatically).

1. Imported the repository in Vercel. Done.
2. Root Directory `web`, preset Next.js. Done.
3. `NEXT_PUBLIC_SITE_URL` = the Vercel address above. Done.
4. `STRAPI_URL` left empty, so the site shows the bundled content. Done.
5. Deployed; all pages respond. Done.
6. `ALLOW_INDEXING` left unset: the site stays out of search engines until launch. Done.
7. Still to do: add the contact-form variables (`SMTP_*`, `LEAD_*`) when the mail account is ready. Until then the contact
   form returns an error on the live site.

### Phase C: Droplet and Strapi

1. **Server access** (section 10).
2. **Server hardening** (section 10).
3. Install Docker and the Compose plugin.
4. Clone the repository to the server and create `cms/.env` with new secrets.
5. Production Compose: publish the CMS port to the server only (`127.0.0.1:1337:1337`), not to the internet.
6. Run only the CMS: `docker compose up -d --build cms`.
7. Put **Caddy** in front for automatic HTTPS on a subdomain such as `cms.yourdomain.com`; open ports 80 and 443 only.
8. Open the CMS admin, create the admin account, load the starter content, then the real content.
9. Create a **new** read-only API token (the one used in development was exposed and must not be reused).

### Phase D: Connect them

1. In Vercel set `STRAPI_URL` to the CMS address and `STRAPI_API_TOKEN` to the new token.
2. Redeploy (the image host is read at build time).
3. In Strapi add a webhook for publish, unpublish and update that calls
   `https://<site>/api/revalidate` with header `x-revalidate-secret: <REVALIDATE_SECRET>`.
4. Test: edit a case study in Strapi, publish, confirm the live site updates without a redeploy.

### Strapi production settings (done in code; set the values on the droplet)

The CMS config now reads three optional variables from `cms/.env`, all off unless set:

| Variable | Set it to | What it does |
|---|---|---|
| `PUBLIC_URL` | `https://cms.yourdomain.com` | Strapi builds the admin and absolute links from the public address instead of `localhost`. |
| `PROXY` | `true` | Strapi trusts the reverse proxy's headers, so it knows the visitor arrived over HTTPS. Required behind Caddy. |
| `CORS_ORIGINS` | The website address(es), comma separated | Limits which websites a browser may call the API from. Unset keeps the default (any origin). |

### Done before the first deploy

| Item | State |
|---|---|
| `noindex` switch (`ALLOW_INDEXING`) | Built. Off by default: the site is hidden from search engines until you set it to `true`. |
| Smooth scrolling (Lenis) and page transitions | Built (section 17). |
| Strapi `url`, `proxy` and CORS settings | Built (above); values to be set on the droplet. |

### Still to build

| Item | Why |
|---|---|
| Production Compose override | Bind the CMS to localhost, add Caddy. |
| Shared rate limit for the form | The current limit is in memory per instance, weak on Vercel. |

---

## 10. Server access (SSH) and hardening

You have a host address and a password. Replace `HOST` below. **Never share the password or a private key in chat,
email or the repository.**

**Connect with the password (first time)**

1. Open PowerShell and run `ssh root@HOST` (use the username your provider gave if different).
2. Type `yes` when asked to trust the server, then enter the password. Nothing shows while typing.
3. If asked to change the password, set a strong one and keep it in a password manager.

**Create your key (once, on the laptop)**

```
ssh-keygen -t ed25519 -C "patrick@intellisoft"
```

Accept the default location and set a passphrase. The public key is shown with
`Get-Content $env:USERPROFILE\.ssh\id_ed25519.pub`. Share only that one line, never `id_ed25519`.

**Install the key on the server**

```
mkdir -p ~/.ssh && chmod 700 ~/.ssh
echo "PASTE_THE_ssh-ed25519_LINE" >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

Test in a **second** window (`ssh root@HOST`). It must ask for the key passphrase before you go on.

**Create a deployment user**

```
adduser deploy
usermod -aG sudo deploy
mkdir -p /home/deploy/.ssh
cp ~/.ssh/authorized_keys /home/deploy/.ssh/
chown -R deploy:deploy /home/deploy/.ssh
chmod 700 /home/deploy/.ssh && chmod 600 /home/deploy/.ssh/authorized_keys
```

Test `ssh deploy@HOST`, then `sudo whoami` (should print `root`).

**Firewall (allow SSH first, or you lock yourself out)**

```
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

**Turn off password login** (only after the key login for `deploy` works)

Edit `/etc/ssh/sshd_config` so it contains `PasswordAuthentication no` and `PermitRootLogin no`, then
`sudo systemctl restart ssh`. Check from a new window before closing the old one.

**Shortcut** (`C:\Users\<you>\.ssh\config`):

```
Host intellisoft
    HostName HOST
    User deploy
    IdentityFile ~/.ssh/id_ed25519
```

Then connect with `ssh intellisoft`.

---

## 11. How to ship a change

There are two lanes.

**Lane 1: code** (design, components, new page types)

1. Make the change on a branch and push it. Vercel gives a private preview link.
2. Merge to `main`. Vercel deploys the live site automatically.

**Lane 2: content** (text, images, new case studies or audience pages)

1. Edit in the CMS on the droplet and publish. No push and no redeploy.
2. With the webhook in place the site updates within seconds; without it, within an hour.

**Changing the CMS structure** (new fields, sections or content types): update the CMS **first**.

1. Commit the change (the structure is in `cms/src`) and regenerate the types: `npx strapi ts:generate-types`, then
   commit the result (the Docker build fails without it).
2. On the droplet: pull the code, then `docker compose up -d --build cms`.
3. Only then let Vercel deploy the front end that uses it.

If the front end goes first, it asks the CMS for something that does not exist, and the site quietly shows the old
bundled content instead of an error.

Content written on the droplet is not in git. Your local copy will not have it unless you point your local site at
the live CMS (set `STRAPI_URL` and a token in your local `.env`) or re-seed.

---

## 12. Backups and recovery

- The only copy of the real content is in two Docker volumes on the droplet: `cms-data` (database) and `cms-uploads`
  (images and files).
- Take a backup before every CMS structure change and on a schedule (nightly is sensible). Copy the backup **off** the
  droplet (a second server, object storage or your own machine).
- DigitalOcean droplet snapshots are a useful extra, not a substitute for a tested content backup.
- To restore, recreate the volumes, copy the backed-up files in, and start the CMS.
- The database is SQLite to start. Move to PostgreSQL if several editors work at once or traffic grows.

*To be written once the droplet is live: the exact backup and restore commands for this setup.*

---

## 13. Security checklist

- [ ] Repository is private; no `.env`, database or uploads are tracked.
- [ ] A **new** Strapi API token is created; the one exposed during development is deleted.
- [ ] Fresh CMS secrets are generated on the server (not the example values).
- [ ] SSH key login works; password login and root login are off.
- [ ] Firewall allows only SSH, 80 and 443.
- [ ] CMS port 1337 is not open to the internet; only Caddy reaches it.
- [ ] CMS admin account uses a strong password; the number of admins is kept small.
- [ ] Staging address is `noindex` until launch.
- [ ] Analytics stay consent-gated (denied by default).
- [ ] The contact form never asks for patient or participant information (the form note says so).

---

## 14. Placeholders and open items

**Content and design**

| Item | State |
|---|---|
| Hospitals and Ministries pages | Built to the supplied designs |
| Researchers page | Hero and challenge from the design; everything below is draft copy |
| Development Partners page | No design supplied; fully draft |
| Three photos on the audience pages (working together x2, researchers hero) | Cropped from the design screenshots as stand-ins; replace with the original files |
| Where We Work countries | Placeholder list taken from the design; confirm with the client |
| Phone number format | Map card shows `+254 770 221 007`, Contact page shows `0770 221007`; choose one |
| Contact page opening hours | Placeholder; confirm with the client |
| Homepage video link | Confirm the YouTube link |
| Partner logos | Original higher-resolution files from the partners' sites not yet downloaded |
| Testimonial avatars | Empty (SVG is refused by the CMS) |
| Placeholder text, testimonials, partner names | To be replaced with client-approved content |

**Technical**

| Item | State |
|---|---|
| Git commit and push | Done: private repository `ID7-by-Creative-Edge/IntelliSOFT-Website` |
| Vercel live link | Done: https://intellisoft-website.vercel.app (Hobby plan; move to Pro before launch) |
| Vercel two-factor sign-in | Off. Turn it on |
| Lenis smooth scroll and page transitions | Built (section 17) |
| `noindex` switch | Built; the site stays hidden from search engines until `ALLOW_INDEXING=true` |
| Strapi production URL, proxy and CORS settings | Built; set the values on the droplet |
| Droplet setup, Caddy, backups | Not started |
| Moving the project folder to OneDrive | Tried and reverted. If repeated: leave out `node_modules` and build folders, and do not run Strapi locally from a synced folder (the SQLite file can be corrupted by syncing). |

---

## 15. Troubleshooting (things already met)

| Symptom | Cause and fix |
|---|---|
| Site shows old content after re-seeding | The website caches CMS content for an hour. Recreate the web container, or use the revalidate webhook. |
| Site shows bundled starter content in production | The CMS is unreachable, or the structure is older than the front end. Check logs for `using bundled content`. |
| CMS Docker build fails with a type error | Generated types are out of date. Run `npx strapi ts:generate-types` and commit the result. |
| CMS refuses to save an entry | SEO title over 70 or description over 170 characters; or an SVG upload. |
| CMS images do not load on the live site | `STRAPI_URL` was not set when the site was built, or the host changed. Set it and redeploy. |
| Docker command in Git Bash fails with `C:/Program Files/Git/...` paths | Run `export MSYS_NO_PATHCONV=1` first. |
| Dev server will not start, port 3200 in use | The Docker website is using it. Stop it or use another port. |
| Contact form shows an error in production | `SMTP_HOST` or `LEAD_TO_EMAIL` is missing. |
| Page jumped toward the footer when changing pages | Caused by CSS `scroll-behavior: smooth` on the page. Fixed with Lenis (section 17). Do not add that CSS rule back. |
| A fixed element inside the page cannot be scrolled (menu, modal) | Lenis captures the mouse wheel. Add `data-lenis-prevent` to the scrollable element, or freeze the page with `lockScroll()` from `src/lib/scroll.ts`. |

---

## 16. The contact form

Strapi is **not** involved in the form.

```
Visitor fills in the form
   -> POST /api/lead  (a function on Vercel, file web/src/app/api/lead/route.ts)
        - checks the fields, ignores bots (hidden honeypot field), limits repeat submissions
        - emails the enquiry through your mail server (SMTP) to LEAD_TO_EMAIL
        - answers the browser, which then records the lead event in analytics
```

- The mail settings are the `SMTP_*`, `LEAD_TO_EMAIL` and `LEAD_FROM_EMAIL` variables on Vercel (section 8). They are
  not in Strapi, and the CMS needs no mail settings for this.
- Nothing is stored. If the email fails to send, the visitor sees an error and the enquiry is lost, so test the form
  after setting the variables.
- Use a mailbox on the company domain and a mail service that publishes SPF and DKIM for that domain (Google Workspace,
  Microsoft 365, or a service such as Brevo, Postmark or Resend), so the emails reach the inbox and not spam.
- Strapi's own email plugin is a separate thing (for example admin password-reset emails) and is not configured here.

**The Contact page layout** (`/contact`, built to the client designs): hero, then "Our Location" (map and four icon cards:
Email, WhatsApp, Phone, Location) beside the "Contact form" card, then **Submit an RFP** and **Frequently asked
questions**.

- The long form is `EnquiryForm` with the `full` option: Name, Email, Organisation, Role, Country (all required),
  "How did you hear about us?" (optional) and the message. The dropdown choices are in
  `web/src/content/contact-options.ts`. `/api/lead` also emails country and source.
- All the text (location heading, form heading and intro, RFP block, FAQ list) is in the Strapi **Contact Page** entry.
  Until a field is filled there, the bundled copy in `web/src/content/fallback.ts` is used. The FAQ answers other than the
  first are draft copy to confirm with the client. Detail labels decide the icon and link (Email, WhatsApp, Phone, else location).
- The map stays behind a "Load interactive map" click (Google sets cookies; consent is denied by default).
- Motion: `ContactMotion.tsx` gives the hero a parallax and makes cards, form fields, checklist and FAQ rows rise in one
  after another (CSS at the end of `globals.css`). FAQ rows ease open and shut using `::details-content`; browsers
  without it switch instantly. All of it is off for reduced motion.

**Optional later:** also save each enquiry in Strapi (a "Lead" content type written by `/api/lead` with a write-only API
token), so there is a record if an email is missed. This stores personal data, so decide the retention period and
who can see it first. The form already tells visitors not to include patient or participant information.

---

## 17. Smooth scrolling and page transitions

Built in `web/src` (components `SmoothScroll.tsx`, `PageTransition.tsx`; helper `lib/scroll.ts`; styles at the end of
`globals.css` under "smooth scrolling and page transitions").

- **Lenis** eases scrolling for mouse wheel and keyboard. Phones keep native touch scrolling. Visitors with reduced
  motion get the browser's normal scrolling.
- **A new page always starts at the top, instantly.** The old CSS `scroll-behavior: smooth` is removed because it made
  the browser animate the reset, which carried visitors from the footer past the page.
- **Links to a place on the same page** (`#conversation`) glide there and stop below the floating header.
  **Back to top** glides with a soft landing.
- **Crossfade between pages** uses the browser's View Transitions API: the old page stays while the new one loads, then the
  new page fades and rises in; the header stays put. Browsers without the API, reduced motion, new-tab links,
  modified clicks, other sites and same-page links are left alone and just work normally.
- **Freezing the page:** the mobile menu and the video pop-up call `lockScroll()` so the page behind does not scroll.
  Anything new that scrolls on its own needs `data-lenis-prevent`.
- To change the feel: scroll duration and easing are in `SmoothScroll.tsx`; the fade is the `vt-in` animation in
  `globals.css`.

---

## 18. Conversion notes

- Written in plain Markdown with pipe tables, so Pandoc converts it directly, for example
  `pandoc docs/PROJECT-HANDBOOK.md -o IntelliSOFT-Handbook.docx`.
- Before converting for a client, remove or reword section 14 (internal open items) and section 13 if needed.
- Keep this file free of secrets so it can be shared.
