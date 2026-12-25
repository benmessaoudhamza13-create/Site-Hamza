"use client";

import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { Hero } from "@/components/blocks";
import { WRAP } from "@/lib/layout";
import { statusOf, useToday } from "@/lib/dates";
import { useLang, useT, type L } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import {
  competences,
  coordonnees,
  experience,
  formation,
  implication,
  pdf,
  profil,
  projets,
  type Entree,
  type Ligne,
} from "@/data/cv";

/*
 * Page CV. À l’écran : rangées du thème. À l’impression (et pour les PDF
 * générés par `npm run cv:pdf`) : une feuille sobre, nom en tête, libellés à
 * gauche, sans en-tête ni pied de page du site.
 */

function CvRow({ label, children, line = false }: { label: string; children: React.ReactNode; line?: boolean }) {
  return (
    <section
      className={`${line ? "border-t border-line pt-12" : ""} print:border-t print:border-[#d4d4d4] print:pt-[5pt]`}
    >
      <div className="grid gap-x-10 gap-y-3 md:grid-cols-[42%_1fr] print:grid-cols-[1.05in_1fr] print:gap-x-[12pt] print:gap-y-0">
        <h2 className="row-label print:text-[7.5pt]! print:leading-[1.5]! print:tracking-[0.06em]!">{label}</h2>
        <div className="row-text print:text-[8.3pt]! print:leading-[1.32]! print:font-normal! print:text-ink!">
          {children}
        </div>
      </div>
    </section>
  );
}

function Statut({ debut, fin }: { debut?: string; fin?: string }) {
  const t = useT();
  const today = useToday();
  if (!debut) return null;
  const s = statusOf(debut, fin ?? null, today);
  if (s === "past") return null;
  return (
    <span
      className={`ml-2 text-[0.75rem] font-bold uppercase tracking-wide print:hidden ${s === "current" ? "text-accent" : "text-[#8f5a12]"}`}
    >
      {t(ui.status[s])}
    </span>
  );
}

function Entrees({ items }: { items: Entree[] }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <div className="space-y-6 print:space-y-[3pt]">
      {items.map((e) => (
        <article key={e.titre.fr} className="break-inside-avoid">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 print:grid print:grid-cols-[1fr_auto] print:gap-x-[10pt]">
            <h3 className="font-bold text-ink print:text-[8.6pt]">
              {e.lien ? (
                <Link href={e.lien} className="transition-colors duration-200 hover:text-accent print:no-underline">
                  {t(e.titre)}
                </Link>
              ) : (
                t(e.titre)
              )}
              <span className="hidden font-normal italic print:inline"> | {t(e.lieu)}</span>
            </h3>
            <p className="whitespace-nowrap text-[0.9375rem] print:text-[8pt]">
              {t(e.periode)}
              <Statut debut={e.debut} fin={e.fin} />
            </p>
          </div>
          <p className="mt-0! print:hidden">{t(e.lieu)}</p>
          {e.points ? (
            <ul className="dash mt-2! print:mt-[1pt]!">
              {e.points[lang].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}

function Lignes({ items }: { items: Ligne[] }) {
  const t = useT();
  return (
    <ul className="dash">
      {items.map((l) => (
        <li key={l.label.fr}>
          <strong>{t(l.label)}</strong>
          {t({ fr: "\u00a0: ", en: ": " } as L)}
          {l.lien ? (
            <Link href={l.lien} className="a print:font-normal! print:text-ink!">
              {t(l.texte)}
            </Link>
          ) : (
            t(l.texte)
          )}
        </li>
      ))}
    </ul>
  );
}

export default function CvView() {
  const t = useT();
  const { lang } = useLang();
  const other = lang === "fr" ? "en" : "fr";
  const linkedin = `https://${coordonnees.linkedin}`;

  return (
    <div className="cv-sheet">
      <div className="print:hidden">
        <Hero size="lg">{t(ui.cv.title)}</Hero>
      </div>

      {/* En-tête imprimé : remplace le bandeau et la navigation du site. */}
      <header className="hidden print:block print:pb-[7pt]">
        <p className="text-[17pt] font-bold uppercase leading-none tracking-[0.04em] text-ink">Hamza Benmessaoud</p>
        <p className="mt-[5pt] text-[8.5pt] text-ink">
          {coordonnees.telephone} | {coordonnees.courriel} | {coordonnees.linkedin} | FR / EN / AR / ES
        </p>
      </header>

      <div className={`${WRAP} flex flex-col gap-14 pt-14 md:gap-16 md:pt-20 print:max-w-none print:gap-[6pt] print:p-0`}>
        <div className="print:hidden">
          <CvRow label={t(ui.cv.pdf)}>
            <p>{t(ui.cv.pdfNote)}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={pdf[lang]} download className="btn btn-accent">
                <Download className="size-4" aria-hidden />
                {t(ui.cv.download)}
              </a>
              <a href={pdf[other]} download className="a inline-flex items-center gap-2 text-[1rem]">
                <FileText className="size-4" aria-hidden />
                {t(ui.cv.otherLang)}
              </a>
            </div>
          </CvRow>
        </div>

        <CvRow label={t(ui.cv.profil)} line>
          <p>{t(profil)}</p>
        </CvRow>

        <CvRow label={t(ui.cv.formation)}>
          <Entrees items={formation} />
        </CvRow>

        <CvRow label={t(ui.cv.experience)}>
          <Entrees items={experience} />
        </CvRow>

        <CvRow label={t(ui.cv.projets)}>
          <Entrees items={projets} />
        </CvRow>

        <CvRow label={t(ui.cv.competences)}>
          <Lignes items={competences} />
        </CvRow>

        <CvRow label={t(ui.cv.implication)}>
          <Lignes items={implication} />
        </CvRow>

        <div className="print:hidden">
          <CvRow label={t(ui.cv.contact)} line>
            <ul className="space-y-1">
              <li>
                <a className="a" href={`mailto:${coordonnees.courriel}`}>
                  {coordonnees.courriel}
                </a>
              </li>
              <li>
                <a className="a" href={`tel:+1${coordonnees.telephone.replace(/\D/g, "")}`}>
                  {coordonnees.telephone}
                </a>
              </li>
              <li>
                <a className="a" href={linkedin} target="_blank" rel="noreferrer noopener">
                  {coordonnees.linkedin}
                </a>
              </li>
              <li>
                {t(ui.cv.languages)}
                {t({ fr: "\u00a0: ", en: ": " } as L)}
                {t(coordonnees.langues)}
              </li>
            </ul>
          </CvRow>
        </div>
      </div>
    </div>
  );
}
