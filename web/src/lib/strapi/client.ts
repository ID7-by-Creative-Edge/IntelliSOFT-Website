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
import type { AiHealthPage, Article, InsightsPage, TeamPage, AboutPage, AudiencePage, CareersPage, LegalPage, CaseStudiesPage, CaseStudy, ContactPage, SiteContent, SolutionPage, SolutionsPage } from "@/types/content";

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
  // A wrong or expired token is refused even for content that is public. Published content needs no token, so try
  // again without it (drafts really do need one, so those still fail loudly).
  if (res.status === 401 && TOKEN && !draft) res = await request(false);
  if (!res.ok) throw new Error(`Strapi ${res.status} for ${path.split("?")[0]}`);
  const json = (await res.json()) as { data: T };
  return json.data;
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

/** Everything a case-study page needs (the list page uses the same fetch: there are only a handful of studies). */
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

/** Draft mode can only be read inside a request (not while, say, the sitemap is built), so fall back to "not a draft". */
async function isDraft() {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}

/** All case studies, in the order set in the CMS. Falls back to the bundled studies if the CMS is empty or unreachable. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  const draft = await isDraft();
  try {
    const list = await strapiGet<CaseStudy[]>(
      `case-studies?${CASE_STUDY_POPULATE}&sort=order:asc&pagination[pageSize]=100`,
      draft,
    );
    if (!list?.length) throw new Error("No case studies published");
    return absolutize(list);
  } catch (err) {
    if (BASE) console.error("[strapi] case studies: using bundled content:", (err as Error).message);
    return fallbackCaseStudies;
  }
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  return (await getCaseStudies()).find((c) => c.slug === slug) ?? null;
}

/** Everything a "Who we work with" page needs. */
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

/** All "Who we work with" pages, in CMS order. Falls back to the bundled pages if the CMS is empty or unreachable. */
export async function getAudiencePages(): Promise<AudiencePage[]> {
  const draft = await isDraft();
  try {
    const list = await strapiGet<AudiencePage[]>(
      `audience-pages?${AUDIENCE_POPULATE}&sort=order:asc&pagination[pageSize]=50`,
      draft,
    );
    if (!list?.length) throw new Error("No audience pages published");
    return absolutize(list);
  } catch (err) {
    if (BASE) console.error("[strapi] audience pages: using bundled content:", (err as Error).message);
    return fallbackAudiencePages;
  }
}

export async function getAudiencePage(slug: string): Promise<AudiencePage | null> {
  return (await getAudiencePages()).find((p) => p.slug === slug) ?? null;
}

/** Everything a /solutions/[slug] page needs. */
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

/** All solution pages. Falls back to the bundled pages if the CMS is empty or unreachable. */
export async function getSolutionPages(): Promise<SolutionPage[]> {
  const draft = await isDraft();
  try {
    const list = await strapiGet<SolutionPage[]>(`solution-pages?${SOLUTION_POPULATE}&pagination[pageSize]=50`, draft);
    if (!list?.length) throw new Error("No solution pages published");
    return absolutize(list);
  } catch (err) {
    if (BASE) console.error("[strapi] solution pages: using bundled content:", (err as Error).message);
    return fallbackSolutionPages;
  }
}

export async function getSolutionPage(slug: string): Promise<SolutionPage | null> {
  return (await getSolutionPages()).find((p) => p.slug === slug) ?? null;
}

/** All articles, newest first. Falls back to the bundled articles if the CMS is empty or unreachable. */
export async function getArticles(): Promise<Article[]> {
  const draft = await isDraft();
  try {
    const list = await strapiGet<Article[]>(
      "articles?populate[image]=true&populate[tags]=true&populate[body][populate]=*&sort=date:desc&pagination[pageSize]=100",
      draft,
    );
    if (!list?.length) throw new Error("No articles published");
    return absolutize(list);
  } catch (err) {
    if (BASE) console.error("[strapi] articles: using bundled content:", (err as Error).message);
    return [...fallbackArticles].sort((a, b) => b.date.localeCompare(a.date));
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  return (await getArticles()).find((a) => a.slug === slug) ?? null;
}

/** The words around the /insights list. */
export async function getInsightsPage(): Promise<InsightsPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<InsightsPage>("insights-page?populate[seo][populate]=shareImage&populate[publications]=true", draft);
    if (!page?.heading) throw new Error("Insights page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] insights page: using bundled content:", (err as Error).message);
    return fallbackInsightsPage;
  }
}

/** Copy for the /work page. */
export async function getCaseStudiesPage(): Promise<CaseStudiesPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<CaseStudiesPage>(
      "case-studies-page?populate[seo][populate]=shareImage&populate[bandCta]=true&populate[bandItems]=true&populate[cta]=true&populate[ctaSecondary]=true",
      draft,
    );
    if (!page?.heading) throw new Error("Case studies page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] case studies page: using bundled content:", (err as Error).message);
    return fallbackCaseStudiesPage;
  }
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

/** The AI in Health page: the demo, how we build AI, the projects, questions and the call to action. */
export async function getAiHealthPage(): Promise<AiHealthPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<AiHealthPage>(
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
      draft,
    );
    if (!page?.heading) throw new Error("AI Health page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] ai health page: using bundled content:", (err as Error).message);
    return fallbackAiHealthPage;
  }
}

/** The Careers page: why work here and the register-your-interest form. */
export async function getCareersPage(): Promise<CareersPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<CareersPage>(
      [
        "careers-page?populate[seo][populate]=shareImage",
        "populate[whyCards]=true",
      ].join("&"),
      draft,
    );
    if (!page?.heading) throw new Error("Careers page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] careers page: using bundled content:", (err as Error).message);
    return fallbackCareersPage;
  }
}

/** The Team page: everyone, in groups. */
export async function getTeamPage(): Promise<TeamPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<TeamPage>(
      "team-page?populate[seo][populate]=shareImage&populate[cta]=true&populate[groups][populate][members][populate]=photo",
      draft,
    );
    if (!page?.heading || !page.groups?.length) throw new Error("Team page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] team page: using bundled content:", (err as Error).message);
    return fallbackTeamPage;
  }
}

/** The About page: story, mission, values, team and recognitions. */
export async function getAboutPage(): Promise<AboutPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<AboutPage>(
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
      draft,
    );
    if (!page?.heroHeading) throw new Error("About page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] about page: using bundled content:", (err as Error).message);
    return fallbackAboutPage;
  }
}

/** The Solutions page: five layers and the "find the right solution" cards. */
export async function getSolutionsPage(): Promise<SolutionsPage> {
  const draft = await isDraft();
  try {
    const page = await strapiGet<SolutionsPage>(
      "solutions-page?populate[seo][populate]=shareImage&populate[layers][populate]=*&populate[findCards][populate]=*&populate[findCta]=true",
      draft,
    );
    if (!page?.heading || !page.layers?.length) throw new Error("Solutions page is empty");
    return absolutize(page);
  } catch (err) {
    if (BASE) console.error("[strapi] solutions page: using bundled content:", (err as Error).message);
    return fallbackSolutionsPage;
  }
}

/** Fetches site content from Strapi; falls back to bundled content on any failure. */
export async function getSiteContent(): Promise<SiteContent> {
  const { isEnabled: draft } = await draftMode();
  try {
    const [settings, homepage] = await Promise.all([
      strapiGet<SiteContent["settings"]>(`site-setting?${SETTINGS_POPULATE}`, draft),
      strapiGet<SiteContent["homepage"]>(`homepage?${HOMEPAGE_POPULATE}`, draft),
    ]);
    if (!homepage?.sections?.length) throw new Error("Homepage has no sections");
    const result = absolutize({ settings, homepage });
    // Overlay fallback moreSlide fixes (videoUrl and CTA) when CMS values are absent or generic
    const fbFeature = fallbackContent.homepage.sections.find(
      (s) => (s as unknown as Record<string, unknown>).__component === "sections.feature-banner",
    ) as unknown as Record<string, unknown> | undefined;
    if (fbFeature?.moreSlides) {
      const feature = result.homepage.sections.find(
        (s) => (s as unknown as Record<string, unknown>).__component === "sections.feature-banner",
      ) as unknown as Record<string, unknown> | undefined;
      if (feature?.moreSlides) {
        const fbSlides = fbFeature.moreSlides as Record<string, unknown>[];
        feature.moreSlides = (feature.moreSlides as Record<string, unknown>[]).map((slide, i) => {
          const fb = fbSlides[i];
          if (!fb) return slide;
          const cta = slide.cta as Record<string, unknown> | undefined;
          return {
            ...slide,
            videoUrl: slide.videoUrl || fb.videoUrl,
            cta: !cta?.url || cta.url === "/work" ? fb.cta : cta,
          };
        });
      }
    }
    return result;
  } catch (err) {
    if (BASE) console.error("[strapi] falling back to bundled content:", (err as Error).message);
    return fallbackContent;
  }
}
