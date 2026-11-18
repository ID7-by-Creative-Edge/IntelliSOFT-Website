/**
 * Countries in the Project Profiles doc's country table that the homepage globe does not show: no project on /work is
 * set in or names them. Kept here, with their codes already checked against globe-data.json, so they can go back on the
 * globe (for example grouped by region) once the client confirms them: move an entry into the globe's `locations`
 * list in fallback.ts.
 */
export const reserveGlobeCountries = [
  { name: "Tanzania", code: "TZ" },
  { name: "Somalia", code: "SO" },
  { name: "Djibouti", code: "DJ" },
  { name: "Sudan", code: "SD" },
  { name: "Eritrea", code: "ER" },
  { name: "Madagascar", code: "MG" },
  { name: "Comoros", code: "KM" },
  { name: "Mauritius", code: "MU" },
  { name: "Seychelles", code: "SC" },
  { name: "Libya", code: "LY" },
  { name: "Côte d'Ivoire", code: "CI" },
  { name: "Benin", code: "BJ" },
  { name: "Colombia", code: "CO" },
] as const;
