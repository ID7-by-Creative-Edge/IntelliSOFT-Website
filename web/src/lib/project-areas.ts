/** A project's category is the Project Profiles doc's own text: "Category", or "Category — Sub-category". */
export const AREA_SEPARATOR = " — ";

const SUB_INDENT = "    "; // non-breaking spaces, so the list keeps the indent that shows a sub-category

export interface AreaOption {
  value: string;
  label: string;
}

const parentOf = (area: string) => area.split(AREA_SEPARATOR)[0];

/** The choices for the category filter: each category once, in order, with its sub-categories indented beneath it. */
export function areaOptions(areas: (string | null | undefined)[]): AreaOption[] {
  const subsByParent = new Map<string, Set<string>>();
  for (const area of areas) {
    if (!area) continue;
    const parent = parentOf(area);
    const subs = subsByParent.get(parent) ?? new Set<string>();
    if (area !== parent) subs.add(area);
    subsByParent.set(parent, subs);
  }
  return [...subsByParent.keys()]
    .sort((a, b) => a.localeCompare(b))
    .flatMap((parent) => [
      { value: parent, label: parent },
      ...[...subsByParent.get(parent)!]
        .sort((a, b) => a.localeCompare(b))
        .map((area) => ({ value: area, label: SUB_INDENT + area.slice(parent.length + AREA_SEPARATOR.length) })),
    ]);
}

/** Choosing a category keeps all of its sub-categories; choosing a sub-category keeps only that one. No choice keeps everything. */
export function inArea(projectArea: string | null | undefined, chosen: string): boolean {
  if (!chosen) return true;
  if (!projectArea) return false;
  return projectArea === chosen || projectArea.startsWith(chosen + AREA_SEPARATOR);
}
