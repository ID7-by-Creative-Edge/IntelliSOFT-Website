// SHOW_AUDIENCE_PAGES=true shows all /who-we-work-with pages. Off: unlisted pages 404,
// get no links from the home cards, and stay out of the sitemap. Default off.
export const AUDIENCE_PAGES_ENABLED = process.env.SHOW_AUDIENCE_PAGES === "true";

// Pages already approved; live regardless of the switch. Delete the switch once all four are here.
const APPROVED_AUDIENCE_PAGES = [
  "ministries-of-health",
  "development-partners",
  "hospitals-and-healthcare-providers",
  "researchers-and-global-health-institutions",
];

export const audiencePageLive = (slug: string) => AUDIENCE_PAGES_ENABLED || APPROVED_AUDIENCE_PAGES.includes(slug);
