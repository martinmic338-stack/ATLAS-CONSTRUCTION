"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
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
  const { dict } = useI18n();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex h-svh min-h-[640px] w-full flex-col justify-end overflow-hidden bg-ink-950">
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
          style={{ animation: i === index ? "ken-burns 9s ease-out forwards" : undefined }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/30" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />

      <div className="container-site relative pb-20 pt-40 md:pb-28">
        <p
          className="eyebrow flex items-center gap-3 text-accent-200"
          style={{ animation: "fade-up 700ms ease-out both" }}
        >
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          {dict.hero.tagline}
        </p>

        <h1
          className="mt-6 max-w-4xl text-[2.6rem] font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl"
          style={{ animation: "fade-up 700ms 120ms ease-out both" }}
        >
          {dict.hero.titleLine1}
          <br className="hidden sm:block" />
          <span className="text-accent-200">{dict.hero.titleAccent}</span>
        </h1>

        <p
          className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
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
            className="group inline-flex items-center justify-center gap-2 bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-ink-950/30 transition-colors hover:bg-accent-600"
          >
            {dict.hero.ctaPrimary}
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 border border-white/40 bg-white/5 px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10"
          >
            {dict.hero.ctaSecondary}
          </Link>
        </div>
      </div>

      <div className="container-site relative z-10 border-t border-white/15 pb-6 pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
          <p className="eyebrow flex items-center gap-2 text-white/70">
            {dict.hero.detailLine}
          </p>
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-white/70">
            <MapPin size={14} className="text-accent" />
            {dict.hero.detailLocation}
          </p>
          <div className="hidden items-center gap-2 sm:flex">
            {slides.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1 transition-all duration-300",
                  i === index ? "w-8 bg-accent" : "w-4 bg-white/30",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
