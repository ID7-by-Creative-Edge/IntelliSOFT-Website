import SiteImage from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/ui/WordReveal";
import type { AboutPage, AboutPerson, Media, Partner } from "@/types/content";
import { AboutIcon } from "./AboutIcon";

const lines = (text: string) => text.split("\n");
const paragraphs = (text?: string | null) => (text ?? "").split(/\n\s*\n/).filter(Boolean);

/** Our story: headline and the 2008 note on the left, three paragraphs on the right. */
export function Story({ page }: { page: AboutPage }) {
  return (
    <section className="abt abt--story" aria-labelledby="story-h">
      <div className="abt__inner abt__two reveal">
        <div>
          {page.storyEyebrow && <p className="abt__eyebrow">{page.storyEyebrow}</p>}
          <h2 id="story-h" className="abt__title abt__title--lg">
            {page.storyHeading}
          </h2>
          {page.storyStat && (
            <p className="abt__stat">
              <strong>{page.storyStat}</strong>
              <span>{page.storyStatText}</span>
            </p>
          )}
        </div>
        <div className="abt__prose">
          {paragraphs(page.storyText).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Mission (teal) and vision (light) side by side. */
export function MissionVision({ page }: { page: AboutPage }) {
  return (
    <section className="abt abt--mv" aria-label="Mission and vision">
      <div className="abt__inner abt__mv reveal">
        <article className="abt__mvcard">
          <p className="abt__mvlabel">
            {page.missionLabel}
            <AboutIcon name="pulse" size={22} />
          </p>
          <p className="abt__mvtext">{page.missionText}</p>
        </article>
        <article className="abt__mvcard">
          <p className="abt__mvlabel">
            {page.visionLabel}
            <AboutIcon name="vision" size={22} />
          </p>
          <p className="abt__mvtext">{page.visionText}</p>
        </article>
      </div>
    </section>
  );
}

/** Six values on a light panel: white cards that turn teal on hover. */
export function Values({ page }: { page: AboutPage }) {
  if (!page.values?.length) return null;
  return (
    <section className="abt abt--panel" aria-labelledby="values-h">
      <div className="abt__panel">
        <div className="abt__inner reveal">
          <div className="abt__head">
            <div>
              {page.valuesEyebrow && <p className="abt__eyebrow">{page.valuesEyebrow}</p>}
              <h2 id="values-h" className="abt__title">
                {page.valuesHeading}
              </h2>
            </div>
            {page.valuesNote && <p className="abt__fine">{page.valuesNote}</p>}
          </div>
          <ul className="abt__values">
            {page.values.map((v) => (
              <li key={v.title} className="abt__value">
                <span className="abt__vicon">
                  <AboutIcon name={v.icon} size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
                <p className="abt__practice">{v.practice}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A portrait, or (until there is one) a soft placeholder that says so. */
function Portrait({ photo, slotText, slotNote, label = "Portrait slot" }: { photo?: Media | null; slotText?: string | null; slotNote?: string | null; label?: string }) {
  if (photo) {
    return (
      <div className="abt__portrait abt__portrait--photo">
        <SiteImage src={photo.url} alt={photo.alternativeText ?? ""} fill sizes="(max-width: 900px) 100vw, 24vw" />
      </div>
    );
  }
  return (
    <div className="abt__portrait">
      <span className="abt__slotlabel">{label}</span>
      <span className="abt__slotmain">
        <AboutIcon name="user" size={22} />
        {slotText}
      </span>
      <span className="abt__slotnote">{slotNote}</span>
    </div>
  );
}

function Leader({ p }: { p: AboutPerson }) {
  return (
    <li className="abt__leader">
      <Portrait photo={p.photo} slotText={p.slotText} slotNote={p.slotNote} />
      <h4>{p.name}</h4>
      {p.title && <p className="abt__role">{p.title}</p>}
      {p.bio && (
        <p className="abt__bio">
          {lines(p.bio).map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </p>
      )}
    </li>
  );
}

/** The team: the founder, the leadership team and a link to the whole team. */
export function Team({ page }: { page: AboutPage }) {
  return (
    <section id="team" className="abt abt--team" aria-labelledby="team-h">
      <div className="abt__inner reveal">
        {page.teamEyebrow && <p className="abt__eyebrow">{page.teamEyebrow}</p>}
        <h2 id="team-h" className="abt__title abt__title--team">
          <WordReveal text={page.teamHeading ?? ""} />
        </h2>

        <article className="abt__founder">
          <Portrait photo={page.founderPhoto} slotText={page.founderSlotText} slotNote={page.founderSlotNote} />
          <div className="abt__fbody">
            {page.founderLabel && <p className="abt__eyebrow">{page.founderLabel}</p>}
            <h3>{page.founderName}</h3>
            {page.founderIntro && <p className="abt__fintro">{page.founderIntro}</p>}
            {page.founderText && <p className="abt__ftext">{page.founderText}</p>}
            {page.founderNote && <p className="abt__fine">{page.founderNote}</p>}
          </div>
        </article>

        {page.leaders && page.leaders.length > 0 && (
          <>
            <div className="abt__head abt__head--leaders">
              <h3 className="abt__sub">{page.leadershipHeading}</h3>
              {page.leadershipNote && <p className="abt__fine">{page.leadershipNote}</p>}
            </div>
            <ul className="abt__leaders">
              {page.leaders.map((p, i) => (
                <Leader key={`${p.name}-${i}`} p={p} />
              ))}
            </ul>
          </>
        )}

        {page.disciplinesCta && (
          <div className="abt__disc">
            <Button cta={page.disciplinesCta} location="about_team" arrow />
          </div>
        )}
      </div>
    </section>
  );
}


/** Recognition: a row of small cards, each with a short coral bar on top. */
export function Awards({ page }: { page: AboutPage }) {
  if (!page.awards?.length) return null;
  return (
    <section className="abt abt--awards" aria-labelledby="awards-h">
      <div className="abt__inner reveal">
        {page.awardsEyebrow && <p className="abt__eyebrow">{page.awardsEyebrow}</p>}
        <h2 id="awards-h" className="abt__title abt__title--awards">
          {page.awardsHeading}
        </h2>
        <ul className="abt__awards">
          {page.awards.map((a) => (
            <li key={a.name} className="abt__award">
              <h3>{a.name}</h3>
              {a.text && <p>{a.text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The order the logos appear in the design; any partner not listed follows. */
const LOGO_ORDER = [
  "Ministry of Health", "Google Health", "CDC", "World Health Organization", "GIZ", "PATH",
  "Medic", "I-TECH", "Management Sciences for Health", "Savannah Informatics", "PharmAccess Foundation", "IGAD",
  "Pharmacy and Poisons Board", "National Cancer Institute of Kenya", "Stanford Medicine", "IntraHealth International",
  "University of Nairobi", "Kabarak University", "Kenya Health Informatics Association", "Safaricom", "Carepay", "Children's National",
];

/** "Organisations we have worked with": every partner logo in a white tile. */
export function Partners({ page, partners }: { page: AboutPage; partners: Partner[] }) {
  const logos = partners.filter((p) => p.logo);
  if (!logos.length) return null;
  const rank = (n: string) => (LOGO_ORDER.includes(n) ? LOGO_ORDER.indexOf(n) : LOGO_ORDER.length);
  const sorted = [...logos].sort((a, b) => rank(a.name) - rank(b.name));
  return (
    <section className="abt abt--partners" aria-labelledby="partners-h">
      <div className="abt__inner reveal">
        {page.partnersEyebrow && <p className="abt__eyebrow">{page.partnersEyebrow}</p>}
        <h2 id="partners-h" className="abt__title abt__title--lg">
          {page.partnersHeading}
        </h2>
        <ul className="abt__logos">
          {sorted.map((p) => (
            <li key={p.name}>
              <SiteImage
                src={p.logo!.url}
                alt={p.logo!.alternativeText ?? p.name}
                width={p.logo!.width ?? 150}
                height={p.logo!.height ?? 48}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
