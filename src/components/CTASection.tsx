"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

type CTASectionProps = {
  title?: string;
  description?: string;
  cta?: string;
  image?: string;
};

export default function CTASection({
  title,
  description,
  cta,
  image = "/images/hero-1.jpg",
}: CTASectionProps) {
  const { dict } = useI18n();

  const heading = title ?? dict.finalCta.title;
  const body = description ?? dict.finalCta.description;
  const button = cta ?? dict.finalCta.cta;

  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 md:py-32">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/80 via-ink-950/50 to-ink-950/95" />

      <div className="container-site relative text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent-400">
          {dict.hero.tagline}
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-bold uppercase leading-[1.1] tracking-tight text-white md:text-5xl">
          {heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
          {body}
        </p>
        <div className="mt-10">
          <a
            href={whatsappLink(waMessages.consultation)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-accent px-9 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-600"
          >
            {button}
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}