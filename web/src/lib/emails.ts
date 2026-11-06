/** The addresses in a field that may hold several, separated by commas, semicolons or spaces. */
export function emails(value: string) {
  return value.split(/[\s,;]+/).filter(Boolean);
}
