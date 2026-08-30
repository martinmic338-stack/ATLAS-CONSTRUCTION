"use client";

import { FileText, IdCard, Hash, CalendarClock } from "lucide-react";
import { company } from "@/lib/company";
import { useI18n } from "@/lib/use-i18n";

export default function IdentitySection() {
  const { dict } = useI18n();

  const identityRows = [
    { icon: FileText, label: dict.identitySection.sectorLabel, value: company.sector },
    { icon: IdCard, label: dict.identitySection.rccmLabel, value: company.rccm },
    { icon: Hash, label: dict.identitySection.numeroLabel, value: company.numero },
    { icon: IdCard, label: dict.identitySection.identifiantLabel, value: company.identifiant },
    { icon: CalendarClock, label: dict.identitySection.validityLabel, value: company.expiration },
  ] as const;

  return (
    <section className="bg-ink-950 py-20 md:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              {dict.identitySection.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">
              {dict.identitySection.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-200">
              {company.city}, {company.province}, {company.country}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:w-2/3">
            {identityRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-3 border-t border-ink-800 pt-4"
              >
                <row.icon size={17} className="shrink-0 text-accent" strokeWidth={1.75} />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-300">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-white">{row.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}