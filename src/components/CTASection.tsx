"use client";

import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { company } from "@/lib/company";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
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
    <section className="relative overflow-hidden bg-ink-950 py-24 md:py-36">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/85 via-ink-950/60 to-ink-950/95" />

      <div className="container-site relative mx-auto max-w-4xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-200">
          {dict.hero.tagline}
        </p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold uppercase leading-[1.04] tracking-tight text-white md:text-6xl">
          {heading}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
          {body}
        </p>

        <div className="mt-10">
          <a
            href={whatsappLink(
              "Bonjour ATLAS CONSTRUCTION, je souhaite discuter d'un projet.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-accent px-9 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-ink-950/30 transition-colors hover:bg-accent-600"
          >
            <WhatsAppIcon className="size-5" />
            {button}
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/70">
          <Phone size={15} className="text-accent" />
          {company.phoneDisplay}
        </p>
      </div>
    </section>
  );
}
