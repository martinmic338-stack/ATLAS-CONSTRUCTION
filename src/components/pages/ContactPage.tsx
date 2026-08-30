import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export default function ContactPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const header = dict.pageHeaders.contact;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
        image="/images/hero-1.jpg"
      />
      <ContactSection />
    </>
  );
}