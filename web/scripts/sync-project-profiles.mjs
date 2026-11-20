#!/usr/bin/env node
/**
 * Rebuilds web/src/content/project-profiles.ts from the client's "Project Profiles" Google Doc, so a re-sync after the
 * client edits the doc is one command:  npm run sync:profiles   (or pass a saved text export: node scripts/sync-project-profiles.mjs file.txt)
 *
 * - A project already on the site keeps its slug, filters, order and country; its wording (title, summary, facts, story) is
 *   replaced by the doc's, word for word.
 * - A project only in the doc is added.
 * - The hand-built case studies in case-studies.ts get the doc's wording through `curatedDocText` (see CURATED).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { fieldText, parseProjectProfiles } from "./project-profiles-parser.mjs";

const DOC_ID = "1Cayq1N0Km-StnBdb9z74lNOyIyO1jkIbobnJ1XR0oJU";
const DOC_URL = `https://docs.google.com/document/d/${DOC_ID}/export?format=txt`;
const OUTPUT = fileURLToPath(new URL("../src/content/project-profiles.ts", import.meta.url));

/** Case studies written by hand in case-studies.ts (with photos), by slug, and the doc title that describes each. */
const CURATED = {
  chanjoke: /^OpenCHANJO/,
  "botswana-emr": /Botswana\)$/,
  "registry-assessment": /^Community Health Worker Registry Assessment/,
  "south-sudan-emr": /\(SSEMR\)$/,
  "echis-v3": /^eCHIS/,
  "living-goods-ngsa": /\(NGSA\)$/,
  "kisumu-hie-safe-mama-tech": /Safe Mama Tech$/,
  "kenya-digital-health-superhighway": /^Kenya Digital Health Superhighway/,
  "nacare-ke": /\(NaCaRe-KE\)$/,
  nphiis: /\(NPHIIS\)$/,
  "who-cybersecurity-guidelines": /^WHO Cybersecurity/,
  "igad-cross-border-framework": /^IGAD Regional Health Data Sharing/,
  "mamas-hub": /^Mama.s Hub$/,
};
/** Written up in full by the client elsewhere: only the title and summary follow the doc. */
const TITLE_AND_SUMMARY_ONLY = new Set(["south-sudan-emr"]);

/** Doc titles that were reworded since the site's slug was made, so the slug cannot be worked out from the title. */
const SLUG_ALIASES = [
  [/^Antimicrobial Stewardship/, "antimicrobial-resistance-and-hospital-acquired"],
  [/^AI for Cervical Cancer/, "ai-for-cervical-cancer-surveillance-and-decision"],
  [/^LLM-Powered Patient Summaries/, "llm-powered-patient-summaries-st-joseph-health"],
  [/^Commtact GOAL/, "commtact-goal-global-digital-contact-tracing"],
  [/^COVID-19/, "covid-19-digital-square-openhie-data-exchange"],
  [/^Local Health System Sustainability/, "local-health-system-sustainability-strengthening"],
  [/^Technical Assistance Platform \(TAP\) — Uganda/, "technical-assistance-platform-uganda-hie-data"],
  [/^SMART Applications/, "smart-applications-dha-certification-and-fhir"],
  [/^Electronic Patient Tracking System/, "openmrs-and-bahmni-powered-electronic-patient"],
  [/^Strengthening Research Regulation/, "strengthening-research-regulation-and-management"],
  [/^KenyaEMR\+/, "kenyaemr-training-and-deployment"],
];

const SUBGROUP_SHORT = {
  RMNCH: /^RMNCH/,
  NCDs: /^Non-Communicable/,
  Cancer: /^Cancer/,
  Malaria: /^Malaria/,
  Immunization: /^Immunization/,
};
const SOLUTION_BY_GROUP = {
  "Capacity Building and Training": "Policy & advisory",
  "Guidelines, Policies and Toolkits": "Policy & advisory",
  "Data, AI and Advanced Analytics": "National health systems",
  "Digital Public Infrastructure (DPI) for Health": "Health information exchange",
  "Disease Surveillance, Health Safety and Compliance": "Disease surveillance",
  "Disease and Program-Specific Digital Solutions": "National health systems",
  "Community Health and Frontline Workforce Solutions": "Community health",
  "Health System Strengthening": "Facility systems",
};
const SOLUTION_BY_SLUG = { "kenyaemr-development-and-deployment": "National health systems" };
const COUNTRY_CODES = { Kenya: "KE", Uganda: "UG", "South Sudan": "SS", Nigeria: "NG", Mozambique: "MZ", Botswana: "BW", Ethiopia: "ET", Liberia: "LR", Rwanda: "RW", Zimbabwe: "ZW", Haiti: "HT" };

const words = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ'’]/g, "") // accents and apostrophes are dropped, not turned into word breaks
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ");
const slugify = (title, maxLength = 48) => {
  const kept = [];
  for (const word of words(title)) {
    if ([...kept, word].join("-").length > maxLength) break;
    kept.push(word);
  }
  return kept.join("-");
};

/** The slug a project already has on the site: an alias, or the longest existing slug the title starts with. */
function existingSlugFor(title, existingSlugs) {
  const alias = SLUG_ALIASES.find(([pattern]) => pattern.test(title));
  if (alias) return alias[1];
  const withoutBrackets = title.replace(/\([^)]*\)/g, " ");
  const starts = [words(title).join("-"), words(withoutBrackets).join("-")];
  const matches = existingSlugs.filter((s) => starts.some((start) => start === s || start.startsWith(`${s}-`)));
  return matches.sort((a, b) => b.length - a.length)[0] ?? null;
}

const tidy = (text) => text.replace(/\s+/g, " ").replace(/\.$/, "").trim();
const isBullet = (line) => /^[*•]\s+/.test(line);
const withoutBullet = (line) => line.replace(/^[*•]\s+/, "");

/** The first sentences of a summary that fit a card, never cut mid-sentence. */
function cardTextOf(summary, limit = 200) {
  if (summary.length <= limit) return summary;
  const sentences = summary.split(/(?<=[.!?])(?<!\b(?:St|Dr|No|vs|e\.g|i\.e)\.)\s+(?=[A-Z“"(])/);
  let text = sentences[0];
  for (const next of sentences.slice(1)) {
    if (`${text} ${next}`.length > limit) break;
    text = `${text} ${next}`;
  }
  return text;
}

/** The group heading, minus the "/AI in Health" tag the doc adds to one heading: the site has eight categories. */
const baseCategoryOf = (entry) => tidy(entry.group.replace(/\/AI in Health$/, ""));
const categoryOf = (entry) => {
  const sub = entry.subgroup && Object.entries(SUBGROUP_SHORT).find(([, pattern]) => pattern.test(entry.subgroup))?.[0];
  return sub ? `${baseCategoryOf(entry)} — ${sub}` : baseCategoryOf(entry);
};

const BLOCKS = {
  summary: { anchor: "overview", nav: "Project overview", heading: "About the project" },
  problem: { anchor: "problem", nav: "Problem addressed", heading: "The problem it addresses" },
  goals: { anchor: "goals", nav: "Goals", heading: "What it set out to do" },
  expectedImpact: { anchor: "expected-impact", nav: "Expected impact", heading: "What it aims to achieve" },
  impact: { anchor: "impact", nav: "Impact", heading: "The impact" },
  role: { anchor: "role", nav: "Our role", heading: "What we did" },
};
const NOT_IN_STORY = new Set(["category", "partners", "technologies", "services", "countries", "video"]);
const LINK_LABEL_ONLY = /^Full case study$/i; // a link in the doc; its address is lost in the text export, so showing it would be a dead label

function storyBlock(field) {
  const known = BLOCKS[field.key];
  const label = field.label.replace(/^\w/, (c) => c.toUpperCase());
  const { anchor, nav, heading } = known ?? { anchor: words(field.label).join("-"), nav: label, heading: label };
  const lines = field.lines.filter((l) => !LINK_LABEL_ONLY.test(l));
  if (!lines.length) return null;
  if (lines.every(isBullet)) {
    return { __component: "story.bullet-list", anchor, navLabel: nav, eyebrow: nav, heading, items: lines.map((l) => ({ text: withoutBullet(l) })) };
  }
  const block = {
    __component: "story.text-block",
    anchor,
    navLabel: nav,
    eyebrow: nav,
    heading,
    body: lines.map((l) => (isBullet(l) ? `• ${withoutBullet(l)}` : l)).join("\n\n"),
  };
  return field.key === "summary" ? { ...block, lead: true, ruleBelow: true } : block;
}

/** Longer than this, a line under "Countries:" is a description (footnote, site details), not a place name. */
const LONGEST_COUNTRY_LINE = 140;

/** The doc sometimes puts prose under "Countries:": the short lines are the places, the rest is kept as story text. */
function splitCountryLines(entry) {
  const lines = (entry.fields.find((f) => f.key === "countries")?.lines ?? []).filter((l) => !LINK_LABEL_ONLY.test(l));
  const isPlace = (line) => line.length <= LONGEST_COUNTRY_LINE && !isBullet(line) && !line.startsWith("*") && !/^n\/?a$/i.test(line);
  return { places: [...new Set(lines.filter(isPlace).map(tidy))], detail: lines.filter((l) => !isPlace(l)) };
}

/** The short place label for a card or eyebrow: drops long bracketed notes and anything after the first ";", ":" or sentence. */
const regionOf = (countries) =>
  countries.replace(/\([^)]{26,}\)/g, "").split(/;|:|\.\s/)[0].replace(/\s+/g, " ").trim();

/** The doc's title can carry an instruction to the editors ("so refer to the project as X"): keep the name, drop the instruction. */
const titleOf = (entry) => entry.title.replace(/,\s*so refer to the project as [^)]*/i, "");

/** Everything on a project page that is the doc's wording. */
function docText(entry) {
  const { places, detail } = splitCountryLines(entry);
  const countries = places.join(", ");
  const focus = categoryOf(entry);
  const summaryLines = entry.fields.find((f) => f.key === "summary")?.lines.filter((l) => !LINK_LABEL_ONLY.test(l) && !isBullet(l)) ?? [];
  const summary = summaryLines[0] ?? "";
  const fact = (label, value) => (value ? [{ label, value: tidy(value) }] : []);
  const video = entry.fields.find((f) => f.key === "video")?.lines.join(" ").match(/https?:\/\/\S+/)?.[0];
  return {
    countries,
    focus,
    partners: fieldText(entry, "partners"),
    text: {
      title: titleOf(entry),
      summary,
      cardText: cardTextOf(summary),
      eyebrow: `${regionOf(countries) || "Global"} · ${focus}`,
      region: regionOf(countries),
      photoNote: `Project screenshot to come: ${entry.title}.`,
      facts: [
        ...fact("Country", countries),
        ...fact("Focus", focus),
        ...fact("Partners", fieldText(entry, "partners")),
        ...fact("Technologies", fieldText(entry, "technologies")),
        ...fact("Our role", fieldText(entry, "services")),
      ],
      story: [
        ...entry.fields.filter((f) => !NOT_IN_STORY.has(f.key)).map(storyBlock),
        ...(detail.length ? [storyBlock({ key: "countries-detail", label: "More detail", lines: detail })] : []),
      ].filter(Boolean),
      ...(video ? { videoUrl: video, videoTitle: entry.title } : {}),
    },
  };
}

/** A project that is only in the doc: wording from the doc, filters worked out from its category and countries. */
function newEntry(entry, slug, order) {
  const { text, countries, focus, partners } = docText(entry);
  const single = countries && !/[,;]| and /.test(countries.replace(/\([^)]*\)/g, "")) ? countries.replace(/\s*\([^)]*\)/g, "") : null;
  const country = single && COUNTRY_CODES[single] ? single : "Multi-country";
  return {
    slug,
    title: text.title,
    summary: text.summary,
    ctaLabel: "View the Project",
    eyebrow: text.eyebrow,
    category: focus,
    country,
    order,
    cardText: text.cardText,
    region: text.region,
    ...(COUNTRY_CODES[country] ? { regionCode: COUNTRY_CODES[country] } : {}),
    photoNote: text.photoNote,
    filterCountry: country,
    filterSolution: SOLUTION_BY_SLUG[slug] ?? SOLUTION_BY_GROUP[baseCategoryOf(entry)] ?? "National health systems",
    filterArea: focus,
    facts: text.facts,
    sidebarHeading: "Connecting health information?",
    sidebarText: "Let's talk about your system and its context.",
    story: text.story,
    ...(text.videoUrl ? { videoUrl: text.videoUrl, videoTitle: text.videoTitle } : {}),
    ...(partners ? { filterPartner: partners.split(/[;,]/)[0].trim() } : {}),
  };
}

/** What a hand-built case study takes from the doc. */
function curatedOverlay(entry, slug) {
  const { text } = docText(entry);
  const { title, summary, cardText } = text;
  if (TITLE_AND_SUMMARY_ONLY.has(slug)) return { title, summary, cardText };
  return { ...text, seo: null };
}

async function readDoc(source) {
  if (existsSync(source)) return readFileSync(source, "utf8");
  const response = await fetch(source);
  if (!response.ok) throw new Error(`Could not read the doc (${response.status})`);
  return response.text();
}

const HEADER = `import type { CaseStudy } from "@/types/content";

/**
 * Projects from the client's "Project Profiles" document that are not hand-built in case-studies.ts.
 * GENERATED by web/scripts/sync-project-profiles.mjs (npm run sync:profiles): re-run it when the doc changes instead of
 * editing this file. Cards without a picture show a grey note.
 */
`;

async function main() {
  const entries = parseProjectProfiles(await readDoc(process.argv[2] ?? DOC_URL));
  if (entries.length < 60) throw new Error(`Only ${entries.length} projects found: the doc layout has probably changed`);
  const { profileCaseStudies: existing = [] } = await import(pathToFileURL(OUTPUT).href).catch(() => ({}));
  const bySlug = new Map(existing.map((p) => [p.slug, p]));
  const usedOrders = existing.map((p) => p.order ?? 0);
  let nextOrder = Math.max(78, ...usedOrders) + 1;

  const profiles = [];
  const curatedDocText = {};
  const added = [];
  const seen = new Set();
  for (const entry of entries) {
    const curatedSlug = Object.keys(CURATED).find((slug) => CURATED[slug].test(entry.title));
    if (curatedSlug) {
      curatedDocText[curatedSlug] = curatedOverlay(entry, curatedSlug);
      continue;
    }
    const slug = existingSlugFor(entry.title, [...bySlug.keys()]);
    const current = slug && bySlug.get(slug);
    if (current) {
      if (current.isCaseStudy) {
        // A written case study keeps its own story and facts; only the name and descriptions follow the doc.
        const { title, summary, cardText } = docText(entry).text;
        profiles.push({ ...current, title, summary, cardText });
        seen.add(slug);
        continue;
      }
      // A project that already has a real picture must not get the "screenshot to come" note.
      const { photoNote: noteFromDoc, ...text } = docText(entry).text;
      const { photoNote: _oldNote, ...kept } = current;
      const note = current.cover ? {} : { photoNote: noteFromDoc };
      profiles.push({ ...kept, ...text, ...note, category: categoryOf(entry), filterArea: categoryOf(entry) });
      seen.add(slug);
      continue;
    }
    const fresh = newEntry(entry, slugify(entry.title), nextOrder++);
    profiles.push(fresh);
    added.push(fresh.title);
  }

  const dropped = existing.filter((p) => !seen.has(p.slug)).map((p) => p.title);
  const body = `export const profileCaseStudies: CaseStudy[] = ${JSON.stringify(profiles, null, 2)};

/** The doc's wording for the hand-built case studies, by slug: case-studies.ts lays it over each one. */
export const curatedDocText: Record<string, Partial<CaseStudy>> = ${JSON.stringify(curatedDocText, null, 2)};
`;
  writeFileSync(OUTPUT, HEADER + body);
  console.log(`${entries.length} projects in the doc: ${profiles.length - added.length} updated, ${added.length} added, ${Object.keys(curatedDocText).length} hand-built case studies reworded.`);
  if (added.length) console.log(`Added:\n  ${added.join("\n  ")}`);
  if (dropped.length) console.log(`On the site but no longer in the doc (removed):\n  ${dropped.join("\n  ")}`);
  const missing = Object.keys(CURATED).filter((slug) => !curatedDocText[slug]);
  if (missing.length) console.log(`Hand-built case studies with no match in the doc (left as they are): ${missing.join(", ")}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
