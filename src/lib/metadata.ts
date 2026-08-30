import type { Metadata } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { siteUrl } from "@/lib/company";
import type { Locale } from "@/lib/i18n";
import { getPath } from "@/lib/i18n";

type LocalePage = "home" | "services" | "about" | "contact";

export function buildPageMetadata(
  locale: Locale,
  page: LocalePage,
  path: string,
): Metadata {
  const dict = getDictionary(locale);
  const meta = dict.meta;

  let title: string;
  let description: string;
  switch (page) {
    case "home":
      title = meta.homeTitle;
      description = meta.homeDescription;
      break;
    case "services":
      title = meta.servicesTitle;
      description = meta.servicesDescription;
      break;
    case "about":
      title = meta.aboutTitle;
      description = meta.aboutDescription;
      break;
    case "contact":
      title = meta.contactTitle;
      description = meta.contactDescription;
      break;
  }

  const url = `${siteUrl}${locale === "fr" ? path : getPath(locale, path)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: `${siteUrl}${path}`,
        en: `${siteUrl}/en${path === "/" ? "" : path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      siteName: "ATLAS CONSTRUCTION SARL",
    },
  };
}
