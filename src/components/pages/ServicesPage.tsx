import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceGrid from "@/components/ServiceGrid";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export default function ServicesPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const header = dict.pageHeaders.services;
  const intro = dict.pageHeaders.servicesIntro;
  const note = dict.pageHeaders.servicesNote;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        highlight={header.highlight}
        description={header.description}
        image="/images/hero-2.jpg"
      />

      <section className="bg-white py-20 md:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow={intro.eyebrow}
              title={intro.title}
              description={intro.description}
              align="center"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <ServiceGrid />
        </div>
      </section>

      <section className="border-y border-ink-100 bg-white py-16">
        <div className="container-site grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              {dict.hero.detailLine}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-ink-600 md:text-lg">
              {note.text}
            </p>
          </div>
          <div className="flex justify-start md:justify-end">
            <a
              href={whatsappLink(waMessages.services)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-accent px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-600"
            >
              {note.cta}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}