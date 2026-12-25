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
  ];

  return (
    <footer className="mt-24 bg-hero">
      <div className={`${WRAP} py-12`}>
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="nav-a">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={`/documents/Hamza_CV_${lang.toUpperCase()}.pdf`} target="_blank" rel="noreferrer noopener" className="nav-a">
              {t(ui.nav.cv)}
            </a>
          </li>
        </ul>
        <div className="mt-8 flex flex-col gap-1 border-t border-line pt-6 text-sm font-semibold text-grey sm:flex-row sm:justify-between">
          <p>Hamza Benmessaoud ©</p>
          <p>
            {t(ui.footer.updated)} {updated}
          </p>
        </div>
        <p className="mt-2 text-sm text-grey">
          {t(ui.footer.credit).split("Yourfolio")[0]}
          <a className="a font-semibold" href="https://github.com/serg/yourfolio" target="_blank" rel="noreferrer noopener">
            Yourfolio
          </a>
          {t(ui.footer.credit).split("Yourfolio")[1]}
        </p>
      </div>
    </footer>
  );
}
