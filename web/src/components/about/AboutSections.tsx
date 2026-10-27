import SiteImage from "@/components/ui/SiteImage";
import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/ui/WordReveal";
import type { AboutPage, AboutPerson, Media } from "@/types/content";
import { AboutIcon } from "./AboutIcon";

const lines = (text: string) => text.split("\n");
const paragraphs = (text?: string | null) => (text ?? "").split(/\n\s*\n/).filter(Boolean);

type Partner = {
  name: string;
  logo: string;
  url?: string;
};

/** Heading that may run over several lines (separated by a line break). */
function Lines({ text }: { text: string }) {
  return (
    <>
      {lines(text).map((l, i) => (
        <span key={i} className="abt__line">
          {l}
        </span>
      ))}
    </>
  );
}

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
                {v.practice && <p className="abt__practice"></p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Why IntelliSOFT: a short pitch on the left and a numbered list on the right. */
// export function Why({ page }: { page: AboutPage }) {
//   if (!page.whyPoints?.length) return null;
//   return (
//     <section className="abt" aria-labelledby="why-h">
//       <div className="abt__inner abt__two abt__two--why reveal">
//         <div>
//           {page.whyEyebrow && <p className="abt__eyebrow">{page.whyEyebrow}</p>}
//           <h2 id="why-h" className="abt__title abt__title--lg">
//             <Lines text={page.whyHeading ?? ""} />
//           </h2>
//           {page.whyText && <p className="abt__lede">{page.whyText}</p>}
//         </div>
//         <ol className="abt__why">
//           {page.whyPoints.map((p, i) => (
//             <li key={p.title}>
//               <span className="abt__whyn">{String(i + 1).padStart(2, "0")}</span>
//               <div>
//                 <h3>{p.title}</h3>
//                 {p.text && <p>{p.text}</p>}
//               </div>
//             </li>
//           ))}
//         </ol>
//       </div>
//     </section>
//   );
// }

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

/** The team: the founder, the leadership slots and the "different disciplines" note. */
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

        {page.disciplinesHeading && (
          <div className="abt__disc">
            {/* <div>
              <h3 className="abt__sub">{page.disciplinesHeading}</h3>
              {page.disciplinesText && <p className="abt__discp">{page.disciplinesText}</p>}
              {page.disciplinesNote && <p className="abt__fine">{page.disciplinesNote}</p>}
            </div> */}
            {page.disciplinesCta && <Button cta={page.disciplinesCta} location="about_team" arrow />}
          </div>
        )}
      </div>
    </section>
  );
}


/** Recognitions: one wide card (with room for a logo) and a row of narrow ones. */
export function Awards({ page }: { page: AboutPage }) {
  if (!page.awards?.length) return null;
  return (
    <section className="abt" aria-labelledby="awards-h">
      <div className="abt__inner reveal">
        {page.awardsEyebrow && <p className="abt__eyebrow">{page.awardsEyebrow}</p>}
        <h2 id="awards-h" className="abt__title abt__title--lg">
          {page.awardsHeading}
        </h2>
        <ul className="abt__awards">
          {page.awards.map((a) => (
            <li key={a.name} className={"abt__award"}>
              {/* {a.featured && (
                <div className="abt__logo">
                  {a.image && <SiteImage src={a.image.url} alt={a.image.alternativeText ?? a.name} fill sizes="30vw" />}
                </div>
              )} */}
              <h3>{a.name}</h3>
              {a.text && <p>{a.text}</p>}
            </li>
          ))}
        </ul>
        {/* {page.awardsNote && <p className="abt__fine abt__fine--below">{page.awardsNote}</p>} */}
      </div>
    </section>
  );
}
