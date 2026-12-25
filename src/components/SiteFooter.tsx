"use client";

import Link from "next/link";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { BUILD_DATE } from "@/lib/dates";
import { WRAP } from "@/lib/layout";

export default function SiteFooter() {
  const t = useT();
  const { lang } = useLang();

  const updated = new Intl.DateTimeFormat(lang === "fr" ? "fr-CA" : "en-CA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${BUILD_DATE}T12:00:00Z`))
    .replace(/^1 /, "1er ");

  const links = [
    { href: "/apropos", label: t(ui.nav.apropos) },
    { href: "/projets", label: t(ui.nav.projets) },
    { href: "/revue", label: t(ui.nav.revue) },
    { href: "/contact", label: t(ui.nav.contact) },
    { href: "/cv", label: t(ui.nav.cv) },
  ];

  const lien = "text-white/80 transition-colors duration-200 hover:text-white";

  return (
    <footer className="bg-night text-white print:hidden">
      <div className={`${WRAP} py-14 md:py-16`}>
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-[1.25rem] font-bold">Hamza Benmessaoud</p>
            <p className="mt-2 max-w-[22rem] text-[0.9375rem] leading-relaxed text-white/70">{t(ui.footer.tagline)}</p>
          </div>
          <nav aria-label={t(ui.footer.pages)}>
            <p className="text-[0.875rem] font-semibold text-white/55">{t(ui.footer.pages)}</p>
            <ul className="mt-3 space-y-2">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={lien}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[0.875rem] font-semibold text-white/55">{t(ui.footer.reach)}</p>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="mailto:hamza.ben-messaoud@hec.ca" className={`${lien} break-all`}>
                  hamza.ben-messaoud@hec.ca
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer noopener" className={lien}>
                  LinkedIn
                </a>
              </li>
              <li>
                <Link href="/cv" className={lien}>
                  {t(ui.apropos.cvLink)}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-[0.8125rem] text-white/60 sm:flex-row sm:justify-between">
          <p>
            {t(ui.footer.updated)} {updated}
          </p>
          <p>
            {t(ui.footer.credit).split("Yourfolio")[0]}
            <a className="underline underline-offset-2 hover:text-white" href="https://github.com/serg/yourfolio" target="_blank" rel="noreferrer noopener">
              Yourfolio
            </a>
            {t(ui.footer.credit).split("Yourfolio")[1]}
          </p>
        </div>
      </div>
    </footer>
  );
}
