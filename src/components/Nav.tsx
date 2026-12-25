"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

export default function Nav() {
  const pathname = usePathname();
  const { lang, setLang } = useLang();
  const t = useT();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/apropos", label: t(ui.nav.parcours), short: t(ui.nav.parcoursShort) },
    { href: "/projets", label: t(ui.nav.projets) },
    { href: "/revue", label: t(ui.nav.revue), short: t(ui.nav.revueShort) },
    { href: "/contact", label: t(ui.nav.contact) },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-paper/92 backdrop-blur-sm transition-colors duration-200 ${
        scrolled ? "border-rule" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="serif text-[1.3125rem] font-[560] tracking-[-0.01em]">Hamza Benmessaoud</span>
          <span className="meta hidden lg:inline">{t(ui.nav.tagline)}</span>
        </Link>

        <nav aria-label="Principale" className="flex flex-wrap items-baseline gap-x-5 gap-y-2 sm:gap-x-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="nav-link"
            >
              {l.short ? (
                <>
                  <span className="sm:hidden">{l.short}</span>
                  <span className="hidden sm:inline">{l.label}</span>
                </>
              ) : (
                l.label
              )}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            aria-label={t(ui.nav.switchTo)}
            title={t(ui.nav.switchTo)}
            lang={lang === "fr" ? "en" : "fr"}
            className="nav-link border-l border-rule pl-4 font-medium sm:pl-5"
          >
            {t(ui.nav.other)}
          </button>
        </nav>
      </div>
    </header>
  );
}
