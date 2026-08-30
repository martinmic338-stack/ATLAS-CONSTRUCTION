"use client";

import { Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/use-i18n";
import { locales } from "@/lib/i18n";
import { getPath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Sélecteur de langue FR / EN.
 * La langue est déterminée par l'URL ( / = français, /en = anglais ),
 * ce qui la rend mémorisée dans le navigateur (URL) et référençable en SEO.
 */
export default function LanguageSwitcher({
  onLight = false,
}: {
  onLight?: boolean;
}) {
  const { locale } = useI18n();
  const pathname = usePathname();

  // Chemin interne indépendant de la langue (ex: /en/services -> /services)
  const internalPath =
    pathname === "/en"
      ? "/"
      : pathname.startsWith("/en")
        ? pathname.slice(3) || "/"
        : pathname;

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-sm border px-1.5 py-1",
        onLight ? "border-white/25" : "border-ink-200",
      )}
      role="group"
      aria-label="Langue / Language"
    >
      <Globe
        size={14}
        className={cn("mr-1", onLight ? "text-ink-300" : "text-ink-400")}
      />
      {locales.map((code) => {
        const active = code === locale;
        const href = getPath(code, internalPath);
        const label = code === "fr" ? "FR" : "EN";
        return (
          <a
            key={code}
            href={href}
            lang={code}
            aria-current={active ? "true" : undefined}
            className={cn(
              "inline-flex size-7 items-center justify-center rounded-sm text-xs font-semibold tracking-wide transition-colors",
              active
                ? "bg-accent text-white"
                : onLight
                  ? "text-ink-200 hover:bg-white/10 hover:text-white"
                  : "text-ink-600 hover:bg-ink-50 hover:text-ink-950",
            )}
          >
            {label}
          </a>
        );
      })}
    </div>
  );
}