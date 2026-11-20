/**
 * Reads the text export of the client's "Project Profiles" Google Doc into one object per project.
 * Pure (no network, no files), so it can be tested: see project-profiles-parser.test.mjs.
 */

/** The line after the last project profile: what follows is events and awards, not projects. */
const PROFILES_END = "Global Digital Health Forums";

/** Labels the doc uses on every profile, mapped to the key the site build reads them by. */
const STANDARD_LABELS = {
  summary: "summary",
  goals: "goals",
  "project goals": "goals",
  objectives: "goals",
  "problem addressed": "problem",
  impact: "impact",
  "expected impact": "expectedImpact",
  "intellisoft's responsibilities": "role",
  category: "category",
  "funders/partners": "partners",
  "funders/partners/clients": "partners",
  "products/technologies": "technologies",
  "products/technologies used": "technologies",
  "services delivered": "services",
  countries: "countries",
  country: "countries",
  "related video": "video",
  "related videos": "video",
  video: "video",
};

/** Labels that the doc sometimes runs on from the previous field without a line break. */
const INLINE_LABELS = [
  "Expected Impact",
  "Impact",
  "Category",
  "Funders/Partners/Clients",
  "Funders/Partners",
  "Products/Technologies",
  "Services Delivered",
  "Countries",
  "Goals",
  "Problem addressed",
  "Key Features",
  "IntelliSOFT[’']s Responsibilities",
];
const INLINE_BREAK = new RegExp(`(?<!Expected)\\s+(?=(?:${INLINE_LABELS.join("|")}):)`, "g");
const NUMBERED_TITLE = /^(\d+)\. (.+)$/;
const GENERIC_LABEL = /^([A-Z][A-Za-z0-9’'/&() -]{1,44}):\s*(.*)$/;

const straighten = (text) => text.replace(/[’‘]/g, "'");

/** An attached video shows in the text export as its file name and a bare "RELATED VIDEO" label, with no link to follow. */
const ATTACHED_VIDEO_NAME = /^\S.*\.(?:mov|mp4)\s*-?\s*RELATED VIDEOS?:?$/i;

function labelOf(line) {
  const match = GENERIC_LABEL.exec(line);
  if (!match) return null;
  const label = match[1].trim();
  const key = STANDARD_LABELS[straighten(label).toLowerCase()] ?? null;
  return { label, key: key ?? `other:${label.toLowerCase()}`, rest: match[2].trim() };
}

/** Splits one profile's lines into labelled fields; text before any label is its summary. */
function readFields(lines) {
  const fields = [];
  const fieldFor = (key, label) => {
    let field = fields.find((f) => f.key === key); // the doc sometimes repeats a label: keep one field
    if (!field) fields.push((field = { key, label, lines: [] }));
    return field;
  };
  let active = null;
  for (const line of lines.flatMap((l) => l.replace(INLINE_BREAK, "\n").split("\n"))) {
    const text = line.trim();
    if (!text || ATTACHED_VIDEO_NAME.test(text)) continue;
    const labelled = labelOf(text);
    if (labelled) {
      active = fieldFor(labelled.key, labelled.label);
      if (labelled.rest) active.lines.push(labelled.rest);
      continue;
    }
    active ??= fieldFor("summary", "Summary");
    active.lines.push(text);
  }
  return fields;
}

/**
 * A group header is a "Category:" line directly above the numbered list; a "Sub-category:" line starts a new sub-group.
 * @returns {{number: number, group: string, subgroup: string|null, title: string, fields: {key: string, label: string, lines: string[]}[]}[]}
 */
export function parseProjectProfiles(docText) {
  const lines = docText.replace(/\r/g, "").split("\n");
  const entries = [];
  let group = null;
  let subgroup = null;
  let current = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line === PROFILES_END) break;
    const nextLine = lines.slice(i + 1).find((l) => l.trim())?.trim() ?? "";
    if (/^Category: /.test(line) && /^(1\. |Sub-category: )/.test(nextLine)) {
      group = line.replace(/^Category: /, "").trim();
      subgroup = null;
      current = null;
      continue;
    }
    if (group && /^Sub-category: /.test(line)) {
      subgroup = line.replace(/^Sub-category: /, "").trim();
      current = null;
      continue;
    }
    if (!group) continue;
    const title = NUMBERED_TITLE.exec(line);
    if (title) {
      current = { number: Number(title[1]), group, subgroup, title: title[2].trim(), raw: [] };
      entries.push(current);
      continue;
    }
    current?.raw.push(line);
  }
  return entries.map(({ raw, ...entry }) => ({ ...entry, fields: readFields(raw) }));
}

/** The text of the first field with this key (all its lines), or null. */
export const fieldText = (entry, key) => {
  const field = entry.fields.find((f) => f.key === key);
  return field && field.lines.length ? field.lines.join(" ") : null;
};
