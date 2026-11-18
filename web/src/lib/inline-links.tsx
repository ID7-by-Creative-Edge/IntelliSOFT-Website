import { Fragment, type ReactNode } from "react";

const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;

/** Plain text with [words](url) turned into links; everything else is shown exactly as written. */
export function withLinks(text: string): ReactNode[] {
  const parts = text.split(LINK);
  return parts.map((part, i) =>
    i % 3 === 0 ? (
      <Fragment key={i}>{part}</Fragment>
    ) : i % 3 === 1 ? (
      <a key={i} href={parts[i + 1]} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    ) : null,
  );
}

/** A text split at blank lines into paragraphs. */
export const paragraphsOf = (text?: string | null) => (text ?? "").split(/\n\s*\n/).filter(Boolean);
