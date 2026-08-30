"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

const slides = [
  { src: "/images/hero-1.jpg", alt: "Chantier de construction — ATLAS CONSTRUCTION SARL" },
  { src: "/images/hero-2.jpg", alt: "Travaux publics et infrastructures" },
  { src: "/images/hero-3.jpg", alt: "Ouvrage en cours de construction" },
] as const;

export default function Hero() {
  const { dict, path, locale } = useI18n();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const location =
    locale === "fr"
      ? "Bukavu — Sud-Kivu — RDC"
      : "Bukavu — South Kivu — DRC";

  return (
    <section className="relative h-svh min-h-[560px] w-full overflow-hidden bg-ink-950">
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          className={cn(
            "object-cover transition-opacity duration-[1500ms] ease-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
          style={{ animation: i === index ? "ken-burns 8s ease-out forwards" : undefined }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/60 to-ink-950/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950/90 to-transparent" />

      <div className="container-site relative flex h-full flex-col justify-center">
        <div className="max-w-2xl">
          <p
            className="font-mono text-xs uppercase tracking-[0.35em] text-accent-400"
            style={{ animation: "fade-up 700ms ease-out both" }}
          >
            {dict.hero.tagline}
          </p>
          <h1
            className="mt-6 text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ animation: "fade-up 700ms 120ms ease-out both" }}
          >
            {dict.hero.titleLine1}
            <br />
            <span className="text-accent">{dict.hero.titleAccent}</span>
          </h1>
          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-white/90 md:text-lg"
            style={{ animation: "fade-up 700ms 240ms ease-out both" }}
          >
            {dict.hero.description}
          </p>

          <div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ animation: "fade-up 700ms 360ms ease-out both" }}
          >
            <a
              href={whatsappLink(waMessages.devis)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-600"
            >
              {dict.hero.ctaPrimary}
              <ArrowRight size={17} />
            </a>
            <Link
              href={path("/services")}
              className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-white/80 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-sm backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20"
            >
              {dict.hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="container-site flex items-end justify-between pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/80">
            {location}
          </p>
          <div className="hidden items-center gap-2 sm:flex">
            {slides.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 transition-all duration-300",
                  i === index ? "w-8 bg-accent" : "w-4 bg-white/40",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}