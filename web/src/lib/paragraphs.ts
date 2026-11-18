const LONG_PARAGRAPH = 420;
const TARGET_LENGTH = 340;
const SENTENCE_END = /(?<=[.!?])\s+(?=[A-Z“"(\[])/;

/** Splits a long paragraph at sentence ends into chunks of about TARGET_LENGTH characters. The words are untouched. */
function breakLong(paragraph: string): string[] {
  if (paragraph.length <= LONG_PARAGRAPH) return [paragraph];
  const chunks: string[] = [];
  for (const sentence of paragraph.split(SENTENCE_END)) {
    const last = chunks.length - 1;
    if (last >= 0 && chunks[last].length + sentence.length < TARGET_LENGTH) chunks[last] += ` ${sentence}`;
    else chunks.push(sentence);
  }
  return chunks;
}

/** A text as readable paragraphs: split at blank lines, and any long one broken at sentence ends. */
export const paragraphsOf = (text?: string | null): string[] =>
  (text ?? "")
    .split(/\n\s*\n/)
    .filter(Boolean)
    .flatMap(breakLong);
