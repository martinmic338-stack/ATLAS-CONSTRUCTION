"use client";

import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { company } from "@/lib/company";
import { whatsappLink, waMessages, telephoneLink, emailLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { useI18n } from "@/lib/use-i18n";

export default function ContactSection() {
  const { dict } = useI18n();

  const channels = [
    {
      icon: MapPin,
      title: dict.contactSection.address,
      value: company.fullAddress,
      href: undefined,
    },
    {
      icon: Phone,
      title: dict.contactSection.phone,
      value: company.phoneDisplay,
      href: telephoneLink,
    },
    {
      icon: Mail,
      title: dict.contactSection.email,
      value: company.email,
      href: emailLink,
    },
  ] as const;

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow={dict.contactSection.eyebrow}
          title={dict.contactSection.title}
          description={dict.contactSection.description}
          align="center"
        />

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {channels.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-4 border border-ink-100 bg-white p-8 text-center transition-shadow hover:shadow-lg hover:shadow-ink-950/5"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-ink-950">
                <item.icon size={20} className="text-accent" strokeWidth={1.75} />
              </span>
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-ink-500">
                {item.title}
              </h3>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-sm font-medium text-ink-950 underline-offset-4 hover:text-accent hover:underline"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm font-medium leading-relaxed text-ink-950">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 border border-ink-100 bg-ink-50 p-8 md:p-12 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
                {dict.contactSection.fastResponse}
              </p>
              <h2 className="mt-3 text-2xl font-bold uppercase tracking-tight text-ink-950 md:text-3xl">
                {dict.contactSection.discussTitle}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-500">
                {dict.contactSection.discussDescription}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappLink(waMessages.projet)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#1ebe5b]"
                >
                  <WhatsAppIcon className="size-5" />
                  {dict.contactSection.contactOnWhatsapp}
                  <ArrowRight size={16} />
                </a>
                <a
                  href={telephoneLink}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-ink-950 px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-ink-950 transition-colors hover:bg-ink-950 hover:text-white"
                >
                  <Phone size={16} />
                  {dict.contactSection.callUs}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-6 border-t-2 border-ink-950 pt-5">
                <p className="text-sm font-medium text-ink-950">{dict.contactSection.phone}</p>
                <p className="text-sm leading-relaxed text-ink-500">{company.phoneDisplay}</p>
              </div>
              <div className="flex flex-col gap-6 border-t-2 border-ink-950 pt-5">
                <p className="text-sm font-medium text-ink-950">{dict.contactSection.email}</p>
                <p className="break-all text-sm leading-relaxed text-ink-500">{company.email}</p>
              </div>
              <div className="flex flex-col gap-6 border-t-2 border-ink-950 pt-5">
                <p className="text-sm font-medium text-ink-950">{dict.contactSection.location}</p>
                <p className="text-sm leading-relaxed text-ink-500">{company.city} — {company.province} — {company.country}</p>
              </div>
              <div className="flex flex-col gap-6 border-t-2 border-ink-950 pt-5">
                <p className="text-sm font-medium text-ink-950">{dict.contactSection.whatsapp}</p>
                <p className="text-sm leading-relaxed text-ink-500">{dict.contactSection.whatsappFast}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}