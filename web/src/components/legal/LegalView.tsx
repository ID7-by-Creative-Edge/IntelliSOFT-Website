import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { LegalPage, SiteSettings } from "@/types/content";
import { LegalToc } from "./LegalToc";

const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** A legal page: title and intro, a sticky "On this page" list on the left and the numbered sections on the right. */
export function LegalView({ page, settings }: { page: LegalPage; settings: SiteSettings }) {
  const sections = page.sections.map((s) => ({ ...s, id: slugify(s.title) }));
  return (
    <>
      <SiteHeader settings={settings} />
      <main id="main" className="legalpage">
        <div className="legal__band" aria-hidden="true" />
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: page.title }]} />
        <div className="legal">
          <header className="legal__head">
            {page.eyebrow && <p className="legal__eyebrow">{page.eyebrow}</p>}
            <h1 className="legal__title">{page.title}</h1>
            {page.intro && <p className="legal__intro">{page.intro}</p>}
          </header>

          <div className="legal__grid">
            <aside className="legal__side" aria-label="On this page">
              <p className="legal__sidelabel">On this page</p>
              <LegalToc items={sections.map((s) => ({ id: s.id, title: s.title }))} />
              {page.questionsEmail && (
                <p className="legal__questions">
                  <strong>{page.questionsLabel ?? "Questions?"}</strong>
                  <a href={`mailto:${page.questionsEmail}`}>{page.questionsEmail}</a>
                </p>
              )}
            </aside>

            <div className="legal__body">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="legal__section" aria-labelledby={`${s.id}-h`}>
                  <h2 id={`${s.id}-h`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </h2>
                  {s.body.split(/\n\s*\n/).map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
