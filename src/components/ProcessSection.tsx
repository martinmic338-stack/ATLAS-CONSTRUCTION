"use client";

import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

export default function ProcessSection() {
  const { dict } = useI18n();
  const p = dict.processSection;

  return (
    <section className="border-y border-ink-100 bg-paper py-20 md:py-32">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={p.eyebrow}
            title={p.title}
            highlight={p.highlight}
            description={p.description}
          />
          <a
            href={whatsappLink(waMessages.consultation)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-600"
          >
            {p.cta}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-14 grid gap-px border border-ink-100 bg-ink-100 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((step, index) => (
            <div
              key={step.title}
              className="group flex flex-col bg-white p-8 transition-colors hover:bg-ink-950"
            >
              <span className="font-display text-sm font-semibold tracking-[0.2em] text-accent">
                0{index + 1}
              </span>
              <h3 className="mt-6 text-lg font-bold uppercase tracking-tight text-ink-950 transition-colors group-hover:text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-500 transition-colors group-hover:text-ink-200">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
