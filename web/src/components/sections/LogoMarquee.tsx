import Image from "@/components/ui/SiteImage";
import { WordReveal } from "@/components/ui/WordReveal";
import type { LogoStripSection, Partner } from "@/types/content";

function Logo({ p }: { p: Partner }) {
  const inner = p.logo ? (
    <Image src={p.logo.url} alt={p.logo.alternativeText ?? p.name} width={p.logo.width ?? 150} height={p.logo.height ?? 48} />
  ) : (
    <span className="marquee__text">{p.name}</span>
  );
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}

/** CSS-only marquee. The duplicate set is hidden from assistive tech; it is static under reduced motion. */
export function LogoMarquee({ heading, partners }: Omit<LogoStripSection, "__component">) {
  return (
    <section className="section" aria-labelledby="trusted-h">
      <h2 id="trusted-h" className="h2">
        <WordReveal text={heading} />
      </h2>
      <div className="marquee">
        {/* --count keeps the scroll speed steady however many partners there are (see .marquee__track) */}
        <ul className="marquee__track" style={{ "--count": partners.length } as React.CSSProperties}>
          {partners.map((p) => (
            <li key={p.name}>
              <Logo p={p} />
            </li>
          ))}
          {partners.map((p) => (
            <li key={`dup-${p.name}`} aria-hidden="true">
              <span className="marquee__text">{p.logo ? "" : p.name}</span>
              {p.logo && <Image src={p.logo.url} alt="" width={p.logo.width ?? 150} height={p.logo.height ?? 48} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
