"use client";

import { Award, BadgeCheck, Handshake, MapPin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useI18n } from "@/lib/use-i18n";

const icons = [Award, BadgeCheck, Handshake, MapPin] as const;

export default function ValuesSection() {
  const { dict } = useI18n();

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container-site">
        <SectionHeading
          eyebrow={dict.valuesSection.eyebrow}
          title={dict.valuesSection.title}
          highlight={dict.valuesSection.highlight}
          description={dict.valuesSection.description}
          align="center"
        />
        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {dict.valuesSection.values.map((value, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={value.title} className="group relative border-t border-ink-100 pt-8">
                <span className="font-display text-sm font-semibold tracking-[0.2em] text-accent">
                  0{index + 1}
                </span>
                <span className="mt-6 flex size-12 items-center justify-center border border-ink-100 bg-paper transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-lg font-bold uppercase tracking-tight text-ink-950">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
