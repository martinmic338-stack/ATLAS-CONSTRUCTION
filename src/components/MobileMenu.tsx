"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "@/lib/company";
import { cn } from "@/lib/utils";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { dict, path } = useI18n();
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const navLinks = [
    { href: path("/"), label: dict.nav.home },
    { href: path("/services"), label: dict.nav.services },
    { href: path("/a-propos"), label: dict.nav.about },
    { href: path("/contact"), label: dict.nav.contact },
  ] as const;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-white transition-all duration-300 lg:hidden md:top-20",
        open
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-2 opacity-0",
      )}
      aria-hidden={!open}
    >
      <nav className="container-site flex flex-col gap-1 py-8">
        {navLinks.map((link, index) => {
          const active =
            link.href === path("/")
              ? pathname === path("/")
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              style={{ transitionDelay: `${index * 40}ms` }}
              className={cn(
                "flex items-center justify-between border-b border-ink-100 py-4 text-lg font-medium uppercase tracking-[0.14em] transition-colors",
                active ? "text-accent" : "text-ink-950 hover:text-accent",
              )}
            >
              {link.label}
            </Link>
          );
        })}

        <div className="mt-8 space-y-4">
          <a
            href={whatsappLink(waMessages.devis)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-sm bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-md transition-colors hover:bg-accent-600"
          >
            <MessageCircle size={18} />
            {dict.nav.requestQuote}
          </a>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <a
              href={`tel:${company.phoneE164}`}
              className="flex items-center justify-center gap-2 rounded-sm border border-ink-200 px-4 py-3 text-sm font-medium text-ink-950 hover:border-accent hover:text-accent"
            >
              <Phone size={16} />
              {dict.nav.call}
            </a>
            <a
              href={whatsappLink(waMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-sm border border-ink-200 px-4 py-3 text-sm font-medium text-ink-950 hover:border-accent hover:text-accent"
            >
              <MessageCircle size={16} />
              {dict.contactSection.whatsapp}
            </a>
          </div>

          <p className="flex items-center gap-2 pt-2 text-sm text-ink-500">
            <MapPin size={16} className="shrink-0 text-accent" />
            {company.fullAddress}
          </p>
        </div>
      </nav>
    </div>
  );
}