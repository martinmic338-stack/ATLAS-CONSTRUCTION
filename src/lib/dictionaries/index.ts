import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import fr from "./fr";
import en from "./en";

export const dictionaries: Record<Locale, Dictionary> = {
  fr,
  en,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
