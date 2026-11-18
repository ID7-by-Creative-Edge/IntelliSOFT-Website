import type { CaseStudy } from "@/types/content";

const MARKS = /[̀-ͯ]/g;
const NON_WORD = /[^a-z0-9]+/;

/** Lower-case, accent-free words, so "Immunisation" and "immunisátion" are the same to the search. */
export const wordsOf = (text: string): string[] =>
  text.normalize("NFD").replace(MARKS, "").toLowerCase().split(NON_WORD).filter(Boolean);

/** Every word a visitor could search a project by: its title, summary, place, partner and "at a glance" facts (our role, technologies). */
export function searchWords(study: CaseStudy): string[] {
  const texts = [
    study.title,
    study.summary,
    study.cardText,
    study.eyebrow,
    study.region,
    study.filterCountry,
    study.filterSolution,
    study.filterArea,
    study.filterPartner,
    ...(study.facts ?? []).map((fact) => fact.value),
  ];
  return [...new Set(texts.flatMap((text) => (text ? wordsOf(text) : [])))];
}

/** True when every word typed starts some word of the project. An empty query matches everything. */
export function matchesQuery(words: string[], query: string): boolean {
  return wordsOf(query).every((typed) => words.some((word) => word.startsWith(typed)));
}
