"use client";

import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { services } from "@/data/services";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

export default function ServiceGrid({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="border-t border-ink-100">
        {services.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}

function ServiceRow({ service }: { service: Service }) {
  const { dict, locale } = useI18n();

  return (
    <a
      href={whatsappLink(waMessages.services)}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-1 items-center gap-5 border-b border-ink-100 py-8 transition-colors hover:bg-paper md:grid-cols-[auto_1fr_auto_auto] md:gap-10 md:px-8 md:py-10 md:hover:pl-10"
    >
      <span className="font-display text-sm font-semibold tracking-[0.2em] text-accent">
        {service.number}
      </span>

      <div className="min-w-0">
        <h3 className="text-2xl font-bold uppercase tracking-tight text-ink-950 transition-colors group-hover:text-accent md:text-3xl">
          {service.title[locale]}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-500 md:text-base">
          {service.description[locale]}
        </p>
      </div>

      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-400 md:block">
        {service.tagline[locale]}
      </span>

      <span className="flex size-14 shrink-0 items-center justify-center border border-ink-200 text-ink-950 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
        <ArrowRight
          size={20}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>

      <span className="sr-only">{dict.servicesSection.requestInfo}</span>
    </a>
  );
}
