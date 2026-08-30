export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Produit la version localisée d'un chemin interne.
 *  /  → /           (français par défaut)
 *  /  → /en         (anglais)
 *  /services → /services (fr) | /en/services (en)
 */
export function getPath(locale: Locale, path: string): string {
  if (locale === "fr") return path;
  const normalized = path === "/" ? "" : path;
  return `/en${normalized}`;
}
