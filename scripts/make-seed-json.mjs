#!/usr/bin/env node
/**
 * Turns the website's built-in content (web/src/content/*.ts) into seed/content.json, which
 * cms/scripts/seed-from-fallback.js loads into an empty CMS. See docs/DOCKER.md, "Fill the CMS with the starting content".
 *
 *   node scripts/make-seed-json.mjs
 *
 * (Needs Node 22.6 or newer: it reads the TypeScript files directly.)
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const load = (file) => import(pathToFileURL(resolve(root, "web/src/content", file)).href);

const site = await load("fallback.ts");
const cases = await load("case-studies.ts");
const audiences = await load("audience-pages.ts");
const solutions = await load("solutions.ts");
const solutionPages = await load("solution-pages.ts");
const articles = await load("articles.ts");
const about = await load("about.ts");
const careers = await load("careers.ts");
const aiHealth = await load("ai-health.ts");
const legal = await load("legal.ts");
const team = await load("team.ts");

const { settings, homepage } = site.fallbackContent;
mkdirSync(resolve(root, "seed"), { recursive: true });
writeFileSync(
  resolve(root, "seed/content.json"),
  JSON.stringify(
    {
      settings,
      homepage,
      contact: site.fallbackContactPage,
      caseStudies: cases.fallbackCaseStudies,
      casePage: cases.fallbackCaseStudiesPage,
      audiencePages: audiences.fallbackAudiencePages,
      solutionsPage: solutions.fallbackSolutionsPage,
      solutionPages: solutionPages.fallbackSolutionPages,
      articles: articles.fallbackArticles,
      insightsPage: articles.fallbackInsightsPage,
      aboutPage: about.fallbackAboutPage,
      careersPage: careers.fallbackCareersPage,
      aiHealthPage: aiHealth.fallbackAiHealthPage,
      legalPages: legal.fallbackLegalPages,
      teamPage: team.fallbackTeamPage,
    },
    null,
    2,
  ),
);
console.log("wrote seed/content.json");
