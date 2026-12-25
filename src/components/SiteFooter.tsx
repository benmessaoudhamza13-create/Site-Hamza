"use client";

import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { BUILD_DATE } from "@/lib/dates";

/** Ligne discrète en bas de chaque page : date de mise à jour et crédit du design. */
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
  const [avant, apres] = t(ui.footer.credit).split("Magic UI");

  return (
    <footer className="mt-20 flex flex-col gap-1 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between print:hidden">
      <p>
        {t(ui.footer.updated)} {updated}
      </p>
      <p>
        {avant}
        <a className="underline underline-offset-2 hover:text-foreground" href="https://github.com/dillionverma/portfolio" target="_blank" rel="noopener noreferrer">
          Magic UI
        </a>
        {apres}
      </p>
    </footer>
  );
}
