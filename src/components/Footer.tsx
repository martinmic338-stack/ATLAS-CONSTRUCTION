"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { company } from "@/lib/company";
import { whatsappLink, waMessages, telephoneLink, emailLink } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

export default function Footer() {
  const { dict, path } = useI18n();

  const navLinks = [
    { href: path("/"), label: dict.nav.home },
    { href: path("/services"), label: dict.nav.services },
    { href: path("/a-propos"), label: dict.nav.about },
    { href: path("/contact"), label: dict.nav.contact },
  ] as const;

  return (
    <footer className="bg-ink-950 text-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt={`Logo ${company.name}`}
                width={40}
                height={40}
                className="size-10 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="text-sm font-bold uppercase tracking-[0.14em]">
                  {company.shortName}
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-ink-300">
                  {company.sector}
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-300">
              {dict.footer.description}
            </p>
          </div>

          <nav aria-label={dict.footer.navigation}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-400">
              {dict.footer.navigation}
            </p>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-400">
              {dict.footer.contact}
            </p>
            <ul className="mt-6 space-y-4 text-sm text-ink-200">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                <span className="leading-relaxed">
                  {company.city} — {company.province} — {company.country}
                </span>
              </li>
              <li>
                <a
                  href={telephoneLink}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone size={16} className="shrink-0 text-accent" />
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={emailLink}
                  className="flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail size={16} className="shrink-0 text-accent" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-400">
              {dict.footer.quote}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-ink-300">
              {dict.footer.quoteDescription}
            </p>
            <a
              href={whatsappLink(waMessages.devis)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-accent px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-600"
            >
              {dict.footer.requestQuote}
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="container-site flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-400">
            © 2026 {company.name}. {dict.footer.rights}
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-400">
            {company.rccm}
          </p>
        </div>
      </div>
    </footer>
  );
}
