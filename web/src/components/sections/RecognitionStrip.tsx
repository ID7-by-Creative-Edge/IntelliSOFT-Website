import Link from "next/link";
import { ArrowRight } from "@/components/ui/ArrowRight";
import { Roll } from "@/components/ui/Roll";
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

/** "Awards & Recognition": a row of short tiles, one per endorsement or listing, and a link to the full text on About. */
export function RecognitionStrip({ eyebrow, heading, items }: Omit<RecognitionSection, "__component">) {
  return (
    <section className="recog" aria-labelledby="recog-h">
      <div className="recog__inner">
        <header className="recog__head">
          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id="recog-h" className="recog__title">
              <WordReveal text={heading} />
            </h2>
          </div>
          <Link href="/about#awards" className="btn btn--outline" data-track="recognition_more" data-track-location="home_recognition">
            <Roll>See all awards and recognition</Roll>
            <ArrowRight />
          </Link>
        </header>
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
