import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import TrustSection, { StatsBand } from "@/components/TrustSection";
import AboutSection from "@/components/AboutSection";
import ServiceGrid from "@/components/ServiceGrid";
import SectionHeading from "@/components/SectionHeading";
import MetierSection from "@/components/MetierSection";
import ValuesSection from "@/components/ValuesSection";
import ProcessSection from "@/components/ProcessSection";
import ProjectsSection from "@/components/ProjectsSection";
import CTASection from "@/components/CTASection";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { showStats } from "@/lib/company";
import { getDictionary } from "@/lib/dictionaries";
import { getPath } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const path = (p: string) => getPath(locale, p);
  const intro = dict.pageHeaders.homeIntro;

  return (
    <>
      <Hero />
      <TrustSection />
      {showStats && <StatsBand />}

      <AboutSection
        eyebrow={intro.eyebrow}
        title={intro.title}
        highlight={intro.highlight}
        paragraphs={intro.paragraphs}
        image="/images/equipe-technique.jpg"
        imageAlt="Équipe technique sur un chantier ATLAS CONSTRUCTION SARL"
        reverse
      >
        <a
          href={whatsappLink(waMessages.projet)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 bg-accent px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-600"
        >
          {dict.intro.cta}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </AboutSection>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow={dict.servicesSection.eyebrow}
              title={dict.servicesSection.title}
              highlight={dict.servicesSection.highlight}
              description={dict.servicesSection.description}
            />
            <a
              href={path("/services")}
              className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent transition-colors hover:text-accent-600"
            >
              {dict.servicesSection.allServices}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <ServiceGrid className="mt-14" />
        </div>
      </section>

      <MetierSection />

      <ValuesSection />

      <ProcessSection />

      <ProjectsSection />

      <CTASection />
    </>
  );
}
