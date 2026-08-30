"use client";

import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

export default function ProjectsSection() {
  const { dict, locale } = useI18n();

  return (
    <section className="bg-ink-100/60 py-20 md:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={dict.projectsSection.eyebrow}
            title={dict.projectsSection.title}
            description={dict.projectsSection.description}
            dark
          />
          <a
            href={whatsappLink(waMessages.projet)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-ink-950 transition-colors hover:text-accent"
          >
            {dict.projectsSection.suggestProject}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden border border-ink-200 bg-white transition-all duration-300 hover:shadow-xl hover:shadow-ink-950/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name[locale]}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {project.placeholder && (
                  <span className="absolute left-4 top-4 bg-ink-950/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent backdrop-blur-sm">
                    {dict.projectsSection.illustrative}
                  </span>
                )}
                <span className="absolute right-4 top-4 bg-white/95 px-3 py-1 text-xs font-semibold text-ink-950">
                  {project.status[locale]}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-2 text-lg font-bold uppercase tracking-tight text-ink-950">
                  {project.name[locale]}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">
                  {project.description[locale]}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                    <MapPin size={13} className="text-accent" />
                    {project.location}
                  </span>
                  <span className="text-xs text-ink-400">{project.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink-400">
          {dict.projectsSection.note}
        </p>
      </div>
    </section>
  );
}