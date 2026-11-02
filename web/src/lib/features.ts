/**
 * Switches for work that is built but not ready to be seen.
 *
 * AUDIENCE_PAGES_ENABLED: the four "Who we work with" pages (/who-we-work-with/...). While it is off, the four cards on
 * the home page do not link anywhere, the pages return a 404 (so typing the address does not work either), and they are
 * left out of the sitemap. Turn it on by setting SHOW_AUDIENCE_PAGES=true (in Vercel, or in `web/.env.local` to keep
 * working on them locally) and redeploying. Off by default, so forgetting the setting is safe.
 */
export const AUDIENCE_PAGES_ENABLED = process.env.SHOW_AUDIENCE_PAGES === "true";

/**
 * Pages that are approved and live even while the switch above is off. Add a page's slug here when its design is
 * approved; once all four are, delete the switch.
 */
const APPROVED_AUDIENCE_PAGES = [
  "ministries-of-health",
  "development-partners",
  "hospitals-and-healthcare-providers",
  "researchers-and-global-health-institutions",
];

export const audiencePageLive = (slug: string) => AUDIENCE_PAGES_ENABLED || APPROVED_AUDIENCE_PAGES.includes(slug);
