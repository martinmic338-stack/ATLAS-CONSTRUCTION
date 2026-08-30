"use client";

import { Award, BadgeCheck, Handshake, CalendarCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useI18n } from "@/lib/use-i18n";

const icons = [Award, BadgeCheck, Handshake, CalendarCheck] as const;

export default function ValuesSection() {
  const { dict } = useI18n();

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow={dict.valuesSection.eyebrow}
          title={dict.valuesSection.title}
          highlight={dict.valuesSection.highlight}
          description={dict.valuesSection.description}
          align="center"
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.valuesSection.values.map((value, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div
                key={value.title}
                className="group border-t-2 border-ink-200 pt-8 transition-colors hover:border-accent"
              >
                <span className="flex size-12 items-center justify-center rounded-sm bg-ink-50 transition-colors group-hover:bg-accent/10">
                  <Icon size={22} className="text-accent" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-base font-bold uppercase tracking-tight text-ink-950">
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