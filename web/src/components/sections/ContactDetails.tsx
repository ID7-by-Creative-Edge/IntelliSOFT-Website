import { emails } from "@/lib/emails";
import type { ContactDetail } from "@/types/content";

const ICONS: Record<string, React.ReactNode> = {
  email: <path d="M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7" />,
  whatsapp: <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5ZM8.7 9.2c.3-1 1.3-.9 1.6-.5l.7 1.3c.2.4-.4 1-.4 1.1.6 1.2 1.7 2.1 2.9 2.6.2 0 .8-.7 1.1-.6l1.4.8c.4.3.5 1.3-.5 1.8-1.2.6-3.4.2-5.4-1.7-1.9-1.9-2.4-3.9-1.4-4.8Z" />,
  phone: <path d="M5 4h3.5l1.5 4-2 1.3a11 11 0 0 0 5.7 5.7L15 13l4 1.5V18a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  location: (
    <>
      <path d="M12 21s6.5-5.6 6.5-11A6.5 6.5 0 0 0 5.5 10c0 5.4 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
};

/** Classifies a detail by its label, so the icon and link behaviour follow the label rather than its position. */
export const kind = (label: string) => (/mail/i.test(label) ? "email" : /whatsapp/i.test(label) ? "whatsapp" : /phone/i.test(label) ? "phone" : "location");
const digits = (v: string) => v.replace(/[^\d+]/g, "");

/** How a value links: email, WhatsApp chat, or one tel: link per number. */
function Value({ label, value }: ContactDetail) {
  const k = kind(label);
  if (k === "email") {
    return (
      <>
        {emails(value).map((a, i) => (
          <span key={a}>
            {i > 0 && ", "}
            <a href={`mailto:${a}`}>{a}</a>
          </span>
        ))}
      </>
    );
  }
  if (k === "whatsapp") return <a href={`https://wa.me/${digits(value).replace("+", "")}`} target="_blank" rel="noopener noreferrer">{value}</a>;
  if (k === "phone") {
    return (
      <>
        {value.split("/").map((n, i) => (
          <span key={n}>
            {i > 0 && " / "}
            <a href={`tel:${digits(n)}`}>{n.trim()}</a>
          </span>
        ))}
      </>
    );
  }
  return <>{value}</>;
}

/** The office details as cards: an icon, a small label and the value. */
export function ContactDetails({ details }: { details: ContactDetail[] }) {
  return (
    <ul className="cdetails" data-stagger>
      {details.map((d) => (
        <li key={d.label} className="cdetails__card">
          <span className="cdetails__icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {ICONS[kind(d.label)]}
            </svg>
          </span>
          <div>
            <span className="cdetails__label">{d.label}</span>
            <span className="cdetails__value">
              <Value {...d} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
