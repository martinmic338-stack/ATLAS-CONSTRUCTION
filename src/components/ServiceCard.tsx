"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

type ServiceCardProps = {
  service: Service;
  large?: boolean;
};

export default function ServiceCard({ service, large = false }: ServiceCardProps) {
  const { dict, locale } = useI18n();

  return (
    <article className="group relative flex flex-col overflow-hidden border border-ink-100 bg-white transition-all duration-300 hover:border-ink-200 hover:shadow-xl hover:shadow-ink-950/5">
      <div className={cnAspect(large)}>
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={
            large
              ? "(min-width: 1024px) 50vw, 100vw"
              : "(min-width: 1024px) 25vw, 100vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 flex size-12 items-center justify-center bg-ink-950/85 font-mono text-sm font-semibold text-accent backdrop-blur-sm">
          {service.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
          {service.tagline[locale]}
        </p>
        <h3 className="mt-2 text-xl font-bold uppercase tracking-tight text-ink-950 lg:text-2xl">
          {service.title[locale]}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">
          {service.description[locale]}
        </p>
        <a
          href={whatsappLink(waMessages.services)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 border-t border-ink-100 pt-5 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors group-hover:text-accent"
        >
          {dict.servicesSection.requestInfo}
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </article>
  );
}

function cnAspect(large: boolean) {
  return `relative w-full overflow-hidden ${large ? "aspect-[16/10] lg:aspect-[16/9]" : "aspect-[16/10]"}`;
}