import "server-only";
import { draftMode } from "next/headers";
import { fallbackAudiencePages } from "@/content/audience-pages";
import { fallbackArticles, fallbackInsightsPage } from "@/content/articles";
import { fallbackSolutionPages } from "@/content/solution-pages";
import { fallbackCaseStudies, fallbackCaseStudiesPage } from "@/content/case-studies";
import { fallbackContactPage, fallbackContent } from "@/content/fallback";
import { fallbackAboutPage } from "@/content/about";
import { fallbackAiHealthPage } from "@/content/ai-health";
import { fallbackCareersPage } from "@/content/careers";
import { fallbackTeamPage } from "@/content/team";
import { fallbackLegalPages } from "@/content/legal";
import { fallbackSolutionsPage } from "@/content/solutions";
import type { AiHealthPage, Article, InsightsPage, TeamPage, AboutPage, AudiencePage, CareersPage, LegalPage, CaseStudiesPage, CaseStudy, ContactPage, FeatureBannerSection, Homepage, LogoStripSection, Partner, SiteContent, SolutionPage, SolutionsPage } from "@/types/content";

// Every getter below falls back to the bundled copy in src/content/ when Strapi is down or returns nothing.
const BASE = process.env.STRAPI_URL;
const TOKEN = process.env.STRAPI_API_TOKEN;

export const CACHE_TAG = "strapi";

/** Deep populate for the homepage dynamic zone (Strapi v5 `on` syntax). */
const HOMEPAGE_POPULATE = [
  "populate[seo][populate]=shareImage",
  "populate[sections][on][sections.hero-slider][populate][slides][populate]=image",
  "populate[sections][on][sections.stats][populate]=stats",
  "populate[sections][on][sections.locations][populate]=locations",
  "populate[sections][on][sections.problem-cards][populate][cards][populate]=image",
  "populate[sections][on][sections.solutions][populate][items][populate][0]=image",
  "populate[sections][on][sections.solutions][populate][items][populate][1]=link",
  "populate[sections][on][sections.audiences][populate][items]=true",
  "populate[sections][on][sections.audiences][populate][collage]=true",
  "populate[sections][on][sections.logo-strip][populate][partners][populate]=logo",
  "populate[sections][on][sections.feature-banner][populate][cta]=true",
  "populate[sections][on][sections.feature-banner][populate][poster]=true",
  "populate[sections][on][sections.feature-banner][populate][sectionCta]=true",
  "populate[sections][on][sections.feature-banner][populate][moreSlides][populate][0]=cta",
  "populate[sections][on][sections.feature-banner][populate][moreSlides][populate][1]=poster",
  "populate[sections][on][sections.case-studies][populate][0]=caseStudies",
  "populate[sections][on][sections.case-studies][populate][1]=cta",
  "populate[sections][on][sections.testimonials][populate][items][populate]=avatar",
  "populate[sections][on][sections.recognition][populate]=items",
  "populate[sections][on][sections.news][populate][0]=cta",
  "populate[sections][on][sections.news][populate][1]=items.image",
  "populate[sections][on][sections.closing-cta][populate]=*",
].join("&");

const SETTINGS_POPULATE =
  "populate[logo]=true&populate[headerCtas]=true&populate[navigation][populate]=children&populate[footerColumns][populate]=links&populate[socialLinks]=true";

async function strapiGet<T>(path: string, draft: boolean): Promise<T> {
  if (!BASE) throw new Error("STRAPI_URL is not set");
  const url = `${BASE}/api/${path}&status=${draft ? "draft" : "published"}`;
  const request = (withToken: boolean) =>
    fetch(url, {
      headers: withToken && TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
      ...(draft ? { cache: "no-store" } : { next: { tags: [CACHE_TAG], revalidate: 3600 } }),
    });
  let res = await request(true);
  // Strapi 401s a bad/expired token even on public content. Published reads don't need one, so retry anonymously.
  // Drafts do need it, so let those fail.
  if (res.status === 401 && TOKEN && !draft) res = await request(false);
  if (!res.ok) throw new Error(`Strapi ${res.status} for ${path.split("?")[0]}`);
  const json = (await res.json()) as { data: T };
  return json.data;
}

const isLogoStrip = (s: { __component: string }): s is LogoStripSection => s.__component === "sections.logo-strip";

/** The logos on the home page's "We are Trusted By" strip, reused on pages that also show partner logos. */
export function homepagePartners(homepage: Homepage): Partner[] {
  return homepage.sections.find(isLogoStrip)?.partners ?? [];
}

/** Make Strapi-relative media URLs absolute. */
function absolutize<T>(node: T): T {
  if (Array.isArray(node)) return node.map(absolutize) as T;
  if (node && typeof node === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(node)) {
      out[k] = k === "url" && typeof v === "string" && v.startsWith("/uploads") ? `${BASE}${v}` : absolutize(v);
    }
    return out as T;
  }
  return node;
}

/** Contact page copy. Fetched on its own so a missing/unpublished entry never affects the homepage. */
export async function getContactPage(): Promise<ContactPage> {
  const { isEnabled: draft } = await draftMode();
  try {
    const page = await strapiGet<ContactPage>(
      "contact-page?populate[seo][populate]=shareImage&populate[details]=true&populate[rfpItems]=true&populate[faqs]=true&populate[formFields][populate][options]=true",
      draft,
    );
    if (!page?.heading) throw new Error("Contact page is empty");
    // the newer blocks (form heading, RFP, FAQ) fall back to the bundled copy until they are filled in the CMS
    const filled = <T,>(v: T[] | null | undefined, d: T[] | null | undefined) => (v?.length ? v : d);
    return absolutize({
      ...fallbackContactPage,
      ...Object.fromEntries(Object.entries(page).filter(([, v]) => v != null && v !== "")),
      rfpItems: filled(page.rfpItems, fallbackContactPage.rfpItems),
      faqs: filled(page.faqs, fallbackContactPage.faqs),
    } as ContactPage);
  } catch (err) {
    if (BASE) console.error("[strapi] contact page: using bundled content:", (err as Error).message);
    return fallbackContactPage;
  }
}

/** Full populate, story included. The /work list reuses this fetch; fine at ~75 studies, revisit before pageSize=100 is hit. */
const CASE_STUDY_POPULATE = [
  "populate[cover]=true",
  "populate[gallery]=true",
  "populate[facts]=true",
  "populate[articleLinks]=true",
  "populate[seo][populate]=shareImage",
  "populate[story][on][story.text-block]=true",
  "populate[story][on][story.cards-pair][populate][cards]=true",
  "populate[story][on][story.connection][populate][nodes]=true",
  "populate[story][on][story.bullet-list][populate][items]=true",
  "populate[story][on][story.pull-quote]=true",
].join("&");

/** draftMode() throws outside a request (e.g. sitemap generation); treat that as published. */
async function isDraft() {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

/** Shared shape behind most getters below: fetch, fall back to bundled content if empty or unreachable. */
async function fetchOr<T>(label: string, path: string, fallback: T, isEmpty: (data: T) => boolean): Promise<T> {
  try {
    const data = await strapiGet<T>(path, await isDraft());
    if (isEmpty(data)) throw new Error("empty");
    return absolutize(data);
  } catch (err) {
    if (BASE) console.error(`[strapi] ${label}: using bundled content:`, (err as Error).message);
    return fallback;
  }
}

/** Sorted by CMS `order`. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  return fetchOr(
    "case studies",
    `case-studies?${CASE_STUDY_POPULATE}&sort=order:asc&pagination[pageSize]=100`,
    fallbackCaseStudies,
    (list) => !list?.length,
  );
}

const AUDIENCE_POPULATE = [
  "populate[seo][populate]=shareImage",
  "populate[hero][populate][0]=image",
  "populate[hero][populate][1]=chips",
  "populate[hero][populate][2]=panelNodes",
  "populate[challenge][populate]=items",
  "populate[lens][populate][0]=items",
  "populate[lens][populate][1]=journeySteps",
  "populate[help][populate]=items",
  "populate[outcomes][populate]=items",
  "populate[cases]=true",
  "populate[relatedCases][populate][caseStudy][populate][0]=cover",
  "populate[working][populate][0]=items",
  "populate[working][populate][1]=image",
  "populate[faq][populate]=items",
  "populate[conversation]=true",
  "populate[showcase][populate]=items.image",
  "populate[logos][populate]=names",
].join("&");

/** Sorted by CMS `order`. */
export async function getAudiencePages(): Promise<AudiencePage[]> {
  return fetchOr(
    "audience pages",
    `audience-pages?${AUDIENCE_POPULATE}&sort=order:asc&pagination[pageSize]=50`,
    fallbackAudiencePages,
    (list) => !list?.length,
  );
}

export async function getAudiencePage(slug: string): Promise<AudiencePage | null> {
  return (await getAudiencePages()).find((p) => p.slug === slug) ?? null;
}

const SOLUTION_POPULATE = [
  "populate[seo][populate]=shareImage",
  "populate[cta]=true",
  "populate[ctaSecondary]=true",
  "populate[badges]=true",
  "populate[image]=true",
  "populate[deliver]=true",
  "populate[solutions]=true",
  "populate[steps]=true",
  "populate[projectsCta]=true",
  "populate[projects][populate]=image",
  "populate[quotes]=true",
  "populate[faqs]=true",
  "populate[closeCta]=true",
  "populate[closeCtaSecondary]=true",
].join("&");

export async function getSolutionPages(): Promise<SolutionPage[]> {
  return fetchOr("solution pages", `solution-pages?${SOLUTION_POPULATE}&pagination[pageSize]=50`, fallbackSolutionPages, (list) => !list?.length);
}

export async function getSolutionPage(slug: string): Promise<SolutionPage | null> {
  return (await getSolutionPages()).find((p) => p.slug === slug) ?? null;
}

/** Newest first. */
export async function getArticles(): Promise<Article[]> {
  return fetchOr(
    "articles",
    "articles?populate[image]=true&populate[tags]=true&populate[body][populate]=*&sort=date:desc&pagination[pageSize]=100",
    [...fallbackArticles].sort((a, b) => b.date.localeCompare(a.date)),
    (list) => !list?.length,
  );
}

/** The words around the /insights list. */
export async function getInsightsPage(): Promise<InsightsPage> {
  return fetchOr(
    "insights page",
    "insights-page?populate[seo][populate]=shareImage&populate[publications]=true",
    fallbackInsightsPage,
    (p) => !p?.heading,
  );
}

/** Copy for the /work page. */
export async function getCaseStudiesPage(): Promise<CaseStudiesPage> {
  return fetchOr(
    "case studies page",
    "case-studies-page?populate[seo][populate]=shareImage&populate[bandCta]=true&populate[bandItems]=true&populate[cta]=true&populate[ctaSecondary]=true",
    fallbackCaseStudiesPage,
    (p) => !p?.heading,
  );
}

/** A legal page (Terms of Use, ...) by slug. */
export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  const draft = await isDraft();
  const bundled = fallbackLegalPages.find((p) => p.slug === slug) ?? null;
  try {
    const res = await strapiGet<LegalPage[]>(
      `legal-pages?filters[slug][$eq]=${encodeURIComponent(slug)}&populate[seo][populate]=shareImage&populate[sections]=true`,
      draft,
    );
    const page = res?.[0];
    if (!page?.sections?.length) throw new Error("Legal page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error(`[strapi] legal page ${slug}: using bundled content:`, (err as Error).message);
    return bundled;
  }
}

export async function getAiHealthPage(): Promise<AiHealthPage> {
  return fetchOr(
    "ai health page",
    [
      "ai-health-page?populate[seo][populate]=shareImage",
      "populate[cta]=true",
      "populate[poster]=true",
      "populate[approachCards]=true",
      "populate[workCta]=true",
      "populate[projects][populate]=image",
      "populate[faqs]=true",
      "populate[ctaPrimary]=true",
      "populate[ctaSecondary]=true",
    ].join("&"),
    fallbackAiHealthPage,
    (p) => !p?.heading,
  );
}

export async function getCareersPage(): Promise<CareersPage> {
  return fetchOr(
    "careers page",
    ["careers-page?populate[seo][populate]=shareImage", "populate[whyCards]=true"].join("&"),
    fallbackCareersPage,
    (p) => !p?.heading,
  );
}

export async function getTeamPage(): Promise<TeamPage> {
  return fetchOr(
    "team page",
    "team-page?populate[seo][populate]=shareImage&populate[cta]=true&populate[groups][populate][members][populate]=photo",
    fallbackTeamPage,
    (p) => !p?.heading || !p.groups?.length,
  );
}

export async function getAboutPage(): Promise<AboutPage> {
  return fetchOr(
    "about page",
    [
      "about-page?populate[seo][populate]=shareImage",
      "populate[heroImage]=true",
      "populate[founderPhoto]=true",
      "populate[values]=true",
      "populate[whyPoints]=true",
      "populate[leaders][populate]=photo",
      "populate[awards][populate]=image",
      "populate[disciplinesCta]=true",
      "populate[cta]=true",
    ].join("&"),
    fallbackAboutPage,
    (p) => !p?.heroHeading,
  );
}

export async function getSolutionsPage(): Promise<SolutionsPage> {
  return fetchOr(
    "solutions page",
    "solutions-page?populate[seo][populate]=shareImage&populate[layers][populate]=*&populate[findCards][populate]=*&populate[findCta]=true",
    fallbackSolutionsPage,
    (p) => !p?.heading || !p.layers?.length,
  );
}

const isFeatureBanner = (s: { __component: string }): s is FeatureBannerSection => s.__component === "sections.feature-banner";
/** A generic CTA the CMS falls back to when no project-specific link is set yet. */
const GENERIC_SLIDE_CTA = "/work";

/** Fills in a CMS slide's missing video/CTA from the matching bundled slide (by position). */
function patchFeatureSlides(cms: FeatureBannerSection, bundled: FeatureBannerSection): FeatureBannerSection {
  if (!bundled.moreSlides || !cms.moreSlides) return cms;
  const fbSlides = bundled.moreSlides;
  return {
    ...cms,
    moreSlides: cms.moreSlides.map((slide, i) => {
      const fb = fbSlides[i];
      if (!fb) return slide;
      return {
        ...slide,
        videoUrl: slide.videoUrl || fb.videoUrl,
        cta: !slide.cta?.url || slide.cta.url === GENERIC_SLIDE_CTA ? fb.cta : slide.cta,
      };
    }),
  };
}

/** Settings + homepage, fetched in parallel. */
export async function getSiteContent(): Promise<SiteContent> {
  const { isEnabled: draft } = await draftMode();
  try {
    const [settings, homepage] = await Promise.all([
      strapiGet<SiteContent["settings"]>(`site-setting?${SETTINGS_POPULATE}`, draft),
      strapiGet<SiteContent["homepage"]>(`homepage?${HOMEPAGE_POPULATE}`, draft),
    ]);
    if (!homepage?.sections?.length) throw new Error("Homepage has no sections");
    const result = absolutize({ settings, homepage });
    const fbFeature = fallbackContent.homepage.sections.find(isFeatureBanner);
    const feature = result.homepage.sections.find(isFeatureBanner);
    if (fbFeature && feature) {
      result.homepage.sections[result.homepage.sections.indexOf(feature)] = patchFeatureSlides(feature, fbFeature);
    }
    return result;
  } catch (err) {
    if (BASE) console.error("[strapi] falling back to bundled content:", (err as Error).message);
    return fallbackContent;
  }
}
