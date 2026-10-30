import Link from "next/link";
import { WordReveal } from "@/components/ui/WordReveal";
import type { RecognitionItem, RecognitionSection } from "@/types/content";

function Card({ item }: { item: RecognitionItem }) {
  const body = (
    <>
      <strong>{item.title}</strong>
      {item.detail && <span>{item.detail}</span>}
    </>
  );
  return item.url ? (
    <Link href={item.url} className="recog__card">
      {body}
    </Link>
  ) : (
    <div className="recog__card">{body}</div>
  );
}

/** "Recognised for open, standards-based work": a row of short tiles, one per endorsement or listing. */
export function RecognitionStrip({ eyebrow, heading, items }: Omit<RecognitionSection, "__component">) {
  return (
    <section className="recog" aria-labelledby="recog-h">
      <div className="recog__inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id="recog-h" className="recog__title">
          <WordReveal text={heading} />
        </h2>
        <ul className="recog__grid">
          {items.map((item) => (
            <li key={item.title} className="reveal">
              <Card item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
