# Session Notes — 2026-11-26: Audit, Seed & Security

## What was asked
1. Mobile nav collapsed menu: active page should use color only, not underline
2. Solutions page featured work cards: ensure each category links to a specific case study
3. Full site audit: links, images, responsiveness
4. Security audit
5. Seed everything

## What was done

### 1. Mobile nav active-page fix (`web/src/styles/15-solutions-page.css`)
Added `@media (max-width: 1200px)` override after the existing aria-current block:
```css
.header__nav a[aria-current="page"] {
  border-bottom-color: #e3edee; /* same as separator, not coral */
  color: var(--teal);
}
.header__nav a[aria-current="page"]::before {
  color: var(--coral);
}
```
Verified via computed styles: `borderBottomColor: rgb(227, 237, 238)`, `color: rgb(15, 122, 150)`.

### 2. Solutions page featured links (`web/src/content/solutions.ts`)
Updated all 6 layers to use specific case study URLs:
- Community Health: `/work/echis-v3` + `featuredLabel: "Read the case study"`
- Facility Systems: `/work/botswana-emr` + `featuredLabel: "Read the case study"`
- HIE: `/work/kisumu-hie-safe-mama-tech` + `featuredLabel: "Read the case study"`
- National Systems: `/work/chanjoke` + `featuredLabel: "Read the case study"` (label added)
- Disease Surveillance: `/work/nphiis` + `featuredLabel: "Read the case study"` (label added)
- Policy: `/work/who-cybersecurity-guidelines` + `featuredLabel: "Read the case study"`

### 3. CMS Seed
- Ran `node scripts/make-seed-json.mjs` to regenerate `seed/content.json`
- Copied into Docker container and ran `node seed-from-fallback.js /tmp/seed`
- Result: 75 case studies, 4 audience pages, 41 solution pages, 27 articles, all pages published
- 149 images uploaded (SVG stubs handled by seed script)
- Had to clear `.next/cache/fetch-cache` and call `/api/revalidate` to bust Next.js cache
- All 6 featured work cards now show correct case study links

### 4. Security audit (`web/next.config.ts`)
Added `Content-Security-Policy` header:
```ts
function buildCsp(isDev: boolean) {
  const connectExtra = isDev ? " ws://localhost:* wss://localhost:*" : "";
  return [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://i.ytimg.com https://www.google-analytics.com https://www.googletagmanager.com",
    "media-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
    "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://cal.com",
    `connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com${connectExtra}`,
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}
```
Pre-existing headers all confirmed: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.

### 5. Audit findings
**Links:** All pages return 200. No broken links found. Checked: `/`, `/solutions`, `/work`, `/about`, `/team`, `/insights`, `/contact`, `/ai-in-health`, `/careers`, `/who-we-work-with/ministries-of-health`, `/who-we-work-with/development-partners`, `/work/echis-v3`, `/work/botswana-emr`, `/work/chanjoke`, `/solutions/community-health-information-systems`, `/privacy-policy`, `/terms-of-use`.

**Images:** 
- WHO and CDC SVG logos: `naturalWidth: 0` in JS (browser quirk for SVGs without dimensions). Both confirmed 200 OK — NOT broken.
- Strapi-backed images: depend on seed. After seed, Strapi serves them correctly.
- No static public images broken.

**Responsiveness:** Homepage and solutions page look good on mobile (375px). Hero, breadcrumbs, section layouts adapt correctly.

**Forms:** Contact form uses JavaScript POST to `/api/lead`. Rate-limited (5/10min/IP), honeypot, length limits, recipient allow-list. No issues.

**API security:**
- `/api/lead`: rate-limited, validated, honeypot, no open relay ✓
- `/api/revalidate`: requires `x-revalidate-secret` header ✓
- `/api/preview`: requires secret param, path validated against `//` prefix ✓

**Missing HSTS:** Not added in Next.js (should be set by Caddy in production).

## Verification commands (to resume)
```
# Start dev server
# (use Claude Code's preview_start with name "intellisoft-web")

# Re-seed after content changes:
node scripts/make-seed-json.mjs
docker compose cp seed/content.json cms:/tmp/seed/content.json
docker compose exec -T cms node seed-from-fallback.js /tmp/seed

# Clear Next.js cache after seed:
# Delete web/.next/cache/fetch-cache
# POST http://localhost:3200/api/revalidate with x-revalidate-secret header
```

## Open items
- Team Member Photos: Mishael Mwangi, David Mukungi, Peter Oiko, Eric Maira, Caleb Njaramba pending
- Privacy Policy page at `/privacy-policy` — using bundled content from Google Doc (not yet auto-fetched)
- Cal.com setup: `NEXT_PUBLIC_CALCOM_LINK` env var needed
- Disease Surveillance showcase: wording for 5 projects
- Testimonials: waiting on 2+ more client quotes
- Partner logos: high-res files needed (8 logos)
- HSTS header: set via Caddy in production, not needed in Next.js
