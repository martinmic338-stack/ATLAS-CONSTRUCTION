"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { getDictionary } from "@/lib/dictionaries";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { getPath } from "@/lib/i18n";

type I18nContextValue = {
  dict: Dictionary;
  locale: Locale;
  path: (path: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({ dict: getDictionary(locale), locale, path: (p) => getPath(locale, p) }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
