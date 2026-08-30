"use client";

import { Building2, MapPin, ShieldCheck, Phone } from "lucide-react";
import { company, stats } from "@/lib/company";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/use-i18n";

export default function TrustSection() {
  const { dict } = useI18n();

  const facts = [
    {
      icon: Building2,
      label: dict.trust.sectorShort,
      value: dict.trust.sectorValue,
    },
    {
      icon: MapPin,
      label: company.city,
      value: dict.trust.cityValue,
    },
    {
      icon: ShieldCheck,
      label: "SARL",
      value: dict.trust.sarlValue,
    },
    {
      icon: Phone,
      label: dict.trust.contactLabel,
      value: company.phoneDisplay,
    },
  ] as const;

  const cell = cn(
    "flex items-center gap-4 px-2 py-8 lg:px-6 lg:py-10",
    "border-ink-800",
    "[&:nth-child(n+3)]:border-t",
    "[&:nth-child(even)]:border-l",
    "lg:[&:nth-child(n+3)]:border-t-0",
    "lg:[&:not(:first-child)]:border-l",
  );

  return (
    <section className="border-b border-ink-800 bg-ink-950 text-white">
      <div className="container-site grid grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className={cell}>
            <fact.icon
              size={22}
              strokeWidth={1.5}
              className="shrink-0 text-accent"
            />
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-300">
                {fact.label}
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {fact.value}
              </p>
            </div>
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
    <section className="border-b border-ink-100 bg-white">
      <div className="container-site grid grid-cols-1 divide-y divide-ink-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {localizedStats.map((stat) => (
          <div key={stat.label} className="px-2 py-10 text-center">
            <p className="text-4xl font-bold tracking-tight text-ink-950 md:text-5xl">
              {stat.value}
              <span className="text-accent">+</span>
            </p>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-ink-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}