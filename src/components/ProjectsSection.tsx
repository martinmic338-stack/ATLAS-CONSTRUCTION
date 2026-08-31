"use client";

import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

export default function ProjectsSection() {
  const { dict, locale } = useI18n();
  const [main, ...rest] = projects;

  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={dict.projectsSection.eyebrow}
            title={dict.projectsSection.title}
            description={dict.projectsSection.description}
          />
          <a
            href={whatsappLink(waMessages.projet)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent transition-colors hover:text-accent-600"
          >
            {dict.projectsSection.suggestProject}
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {main && (
          <a
            href={whatsappLink(waMessages.projet)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-14 grid overflow-hidden border border-ink-100 bg-paper lg:grid-cols-2"
          >
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={main.image}
                alt={main.name[locale]}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {main.placeholder && (
                <span className="absolute left-4 top-4 bg-ink-950/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-200 backdrop-blur-sm">
                  {dict.projectsSection.illustrative}
                </span>
              )}
            </div>
            <div className="flex flex-col justify-between p-8 lg:p-12">
              <div>
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-accent">
                  01 · {main.category}
                </span>
                <h3 className="mt-4 text-2xl font-bold uppercase tracking-tight text-ink-950 md:text-3xl">
                  {main.name[locale]}
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-500 md:text-base">
                  {main.description[locale]}
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-ink-100 pt-5">
                <span className="flex items-center gap-2 text-sm font-medium text-ink-600">
                  <MapPin size={15} className="text-accent" />
                  {main.location}
                </span>
                <span className="flex size-12 items-center justify-center border border-ink-200 text-ink-950 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight size={20} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </a>
        )}

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {rest.slice(0, 2).map((project, i) => (
            <a
              key={project.id}
              href={whatsappLink(waMessages.projet)}
              target="_blank"
              rel="noopener noreferrer"
              className="group border border-ink-100 bg-paper transition-colors hover:bg-ink-950"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name[locale]}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {project.placeholder && (
                  <span className="absolute left-4 top-4 bg-ink-950/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-200 backdrop-blur-sm">
                    {dict.projectsSection.illustrative}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <div className="min-w-0">
                  <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-accent">
                    0{i + 2} · {project.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold uppercase tracking-tight text-ink-950 transition-colors group-hover:text-white">
                    {project.name[locale]}
                  </h3>
                  <span className="mt-2 flex items-center gap-1.5 text-xs font-medium text-ink-500 transition-colors group-hover:text-ink-200">
                    <MapPin size={13} className="text-accent" />
                    {project.location}
                  </span>
                </div>
                <span className="flex size-11 shrink-0 items-center justify-center border border-ink-200 text-ink-950 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-400">
          {dict.projectsSection.note}
        </p>
      </div>
    </section>
  );
}
