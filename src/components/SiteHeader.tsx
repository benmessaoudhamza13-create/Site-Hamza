"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

import { WRAP } from "@/lib/layout";

/** Logo carré, à la manière du thème Yourfolio. */
export function Logo() {
  return (
    <span className="flex h-14 w-14 items-center justify-center bg-ink text-xl font-bold tracking-tight text-white sm:h-[71px] sm:w-[71px] sm:text-2xl">
      HB
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLang();
  const t = useT();
  // Le menu mobile se referme de lui-même quand on change de page.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/apropos", label: t(ui.nav.apropos) },
    { href: "/projets", label: t(ui.nav.projets) },
    { href: "/revue", label: t(ui.nav.revue) },
    { href: "/contact", label: t(ui.nav.contact) },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const items = (
    <>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="nav-a" aria-current={isActive(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        </li>
      ))}
      <li>
        <Link
          href="/cv"
          className="btn btn-accent btn-sm"
          aria-current={isActive("/cv") ? "page" : undefined}
        >
          {t(ui.nav.cv)}
        </Link>
      </li>
      <li>
        <button
          type="button"
          onClick={() => setLang(lang === "fr" ? "en" : "fr")}
          aria-label={t(ui.nav.switchTo)}
          lang={lang === "fr" ? "en" : "fr"}
          className="nav-a border border-[#bdbdbd] px-2 py-1 text-[0.875rem] no-underline! hover:border-accent"
        >
          {t(ui.nav.other)}
        </button>
      </li>
    </>
  );

  return (
    <header className={`sticky top-0 z-40 bg-hero print:hidden transition-shadow duration-300 ${scrolled ? "shadow-[0_5px_7px_0_rgba(1,1,1,0.1)]" : ""}`}>
      <a
        href="#contenu"
        className="absolute left-2 top-2 -translate-y-24 bg-ink px-3 py-2 text-sm font-semibold text-white focus-visible:translate-y-0"
      >
        {t(ui.nav.skip)}
      </a>
      <div className={`${WRAP} flex items-center justify-between transition-[padding] duration-300 ${scrolled ? "py-3" : "py-4 sm:py-6"}`}>
        <Link href="/" aria-label={t(ui.nav.home)}>
          <Logo />
        </Link>

        <nav aria-label="Principale" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">{items}</ul>
        </nav>

        <button
          type="button"
          className="relative h-6 w-8 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpenedAt(open ? null : pathname)}
        >
          <span className="sr-only">{t(ui.nav.menu)}</span>
          <span className={`absolute left-0 h-[3px] w-full bg-ink transition-all duration-300 ${open ? "top-[10px] rotate-[135deg]" : "top-0"}`} />
          <span className={`absolute left-0 top-[10px] h-[3px] w-full bg-ink transition-all duration-300 ${open ? "-rotate-[135deg]" : ""}`} />
          <span className={`absolute left-0 h-[3px] w-full bg-ink transition-all duration-300 ${open ? "top-[10px] opacity-0" : "top-5"}`} />
        </button>
      </div>

      {open ? (
        <nav id="menu-mobile" aria-label="Principale" className="border-t border-line bg-hero pb-6 pt-2 shadow-[0_5px_7px_0_rgba(1,1,1,0.1)] md:hidden">
          <ul className="flex flex-col items-center gap-4 text-xl">{items}</ul>
        </nav>
      ) : null}
    </header>
  );
}
