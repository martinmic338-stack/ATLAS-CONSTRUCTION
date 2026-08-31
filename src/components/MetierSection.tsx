"use client";

import Image from "next/image";
import { useI18n } from "@/lib/use-i18n";

export default function MetierSection() {
  const { dict } = useI18n();
  const m = dict.metierSection;

  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 md:py-40">
      <Image
        src="/images/coulage.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/40 to-ink-950/95" />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-paper to-transparent" />

      <div className="container-site relative">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent-200">
              {m.eyebrow}
            </span>
            <h2 className="mt-4 text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
              {m.title}
              <br />
              <span className="text-accent-200">{m.highlight}</span>
            </h2>
          </div>

          <div className="lg:pb-4">
            <p className="max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              {m.description}
            </p>
            <div className="mt-8 inline-flex items-center gap-x-4 border-l-2 border-accent pl-5">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-ink-300">
                {m.statLabel}
              </span>
              <span className="font-display text-sm font-bold tracking-[0.1em] text-white">
                {m.statValue}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
