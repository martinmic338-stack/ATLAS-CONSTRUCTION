"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { cn } from "@/lib/utils";
import { whatsappLink, waMessages } from "@/lib/whatsapp";
import { useI18n } from "@/lib/use-i18n";

export default function Navbar() {
  const { dict, path } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const onLight = !scrolled && !open;

  const navLinks = [
    { href: path("/"), label: dict.nav.home },
    { href: path("/services"), label: dict.nav.services },
    { href: path("/a-propos"), label: dict.nav.about },
    { href: path("/contact"), label: dict.nav.contact },
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-all duration-300",
          scrolled || open
            ? "border-b border-ink-100 bg-white/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-site flex h-16 items-center justify-between gap-4 md:h-20">
          <Logo onLight={onLight} />

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active =
                link.href === path("/")
                  ? pathname === path("/")
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-[13px] font-medium uppercase tracking-[0.14em] transition-colors",
                    active
                      ? "text-accent"
                      : onLight
                        ? "text-white/90 hover:text-white"
                        : "text-ink-600 hover:text-ink-950",
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300",
                      active ? "bg-accent scale-x-100" : "bg-accent",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher onLight={onLight} />
            <a
              href={whatsappLink(waMessages.devis)}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 bg-accent px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-all hover:bg-accent-600 hover:shadow-md md:inline-flex"
            >
              {dict.nav.requestQuote}
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              aria-label={dict.nav.openMenu}
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-sm border transition-colors lg:hidden",
                onLight
                  ? "border-white/25 text-white hover:bg-white/10"
                  : "border-ink-200 text-ink-950 hover:bg-ink-50",
              )}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}