"use client";

import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { BUILD_DATE } from "@/lib/dates";

export default function Footer() {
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

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="serif text-lg font-[560]">Hamza Benmessaoud</p>
          <p className="small mt-1">
            {t(ui.nav.tagline)}, HEC Montréal. {t(ui.contact.location)}.
          </p>
        </div>
        <ul className="small flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="link" href="mailto:hamza.ben-messaoud@hec.ca">
              hamza.ben-messaoud@hec.ca
            </a>
          </li>
          <li>
            <a className="link num" href="tel:+14386301061">
              438 630-1061
            </a>
          </li>
          <li>
            <a className="link" href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
        <p className="meta">
          {t(ui.footer.updated)} {updated}
        </p>
      </div>
    </footer>
  );
}
