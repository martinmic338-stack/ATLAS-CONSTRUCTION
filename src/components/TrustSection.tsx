"use client";

import { Phone } from "lucide-react";
import { company, stats } from "@/lib/company";
import { useI18n } from "@/lib/use-i18n";

export default function TrustSection() {
  const { dict } = useI18n();

  const facts = [
    { label: dict.trust.sectorShort, value: dict.trust.sectorValue },
    { label: company.city, value: dict.trust.location },
    { label: "RCCM", value: dict.trust.rccm },
    { label: dict.trust.contact, value: company.phoneDisplay },
  ] as const;

  return (
    <section className="border-b border-ink-100 bg-paper">
      <div className="container-site grid grid-cols-1 divide-y divide-ink-100 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-x">
        {facts.map((fact, i) => (
          <div
            key={fact.label}
            className="flex flex-col gap-1 px-2 py-6 sm:px-8 first:pl-0 last:pr-0 sm:py-8"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-ink-400">
              {i === 3 && <Phone size={13} className="mr-1.5 inline-block text-accent" />}
              {fact.label}
            </span>
            <span className="text-sm font-semibold text-ink-900">{fact.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StatsBand() {
  const { dict } = useI18n();

  const localizedStats = [
    { value: stats[0].value, label: dict.trust.statsYears },
    { value: stats[1].value, label: dict.trust.statsProjects },
    { value: stats[2].value, label: dict.trust.statsPeople },
  ];

  return (
    <section className="border-b border-ink-100 bg-paper">
      <div className="container-site grid grid-cols-1 divide-y divide-ink-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {localizedStats.map((stat) => (
          <div key={stat.label} className="px-2 py-10 text-center">
            <p className="font-display text-5xl font-bold tracking-tight text-ink-950 md:text-6xl">
              {stat.value}
              <span className="text-accent">+</span>
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
