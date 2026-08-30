import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import AboutSection from "@/components/AboutSection";
import ValuesSection from "@/components/ValuesSection";
import IdentitySection from "@/components/IdentitySection";
import CTASection from "@/components/CTASection";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export default function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const h = dict.pageHeaders.about;
  const finalCta = dict.pageHeaders.aboutFinalCta;

  return (
    <>
      <PageHeader
        eyebrow={h.eyebrow}
        title={h.title}
        highlight={h.highlight}
        description={h.description}
        image="/images/hero-3.jpg"
      />

      <AboutSection
        eyebrow={h.sectionEyebrow}
        title={h.sectionTitle}
        highlight={h.sectionHighlight}
        paragraphs={h.paragraphs}
        bullets={h.bullets}
        image="/images/reunion-securite.jpg"
        imageAlt="Réunion sécurité sur un chantier ATLAS CONSTRUCTION SARL"
      >
        <a
          href={whatsappLink(waMessages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-sm bg-ink-950 px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent"
        >
          {h.cta}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </AboutSection>

      <ValuesSection />

      <IdentitySection />

      <CTASection
        title={finalCta.title}
        description={finalCta.description}
        image="/images/coulage.jpg"
      />
    </>
  );
}