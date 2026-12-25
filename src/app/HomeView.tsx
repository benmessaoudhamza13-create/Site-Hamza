"use client";

import Link from "next/link";
import { projets } from "@/data/projets";
import type { NoteMeta } from "@/lib/revue";
import { statusOf, useToday, type Status } from "@/lib/dates";
import { useLang, useT, type L } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Band, Hero } from "@/components/blocks";
import ProjectCard from "@/components/ProjectCard";

const FEATURED = ["modele-factoriel-devises", "cad-usd-determinants", "dollarama-esg"];
const featured = FEATURED.map((s) => projets.find((p) => p.slug === s)!).filter(Boolean);

/** Ce qui est en cours ou commence bientôt ; disparaît une fois terminé. */
const maintenant: { start: string | null; end: string | null; quoi: L; ou: L; lien?: string }[] = [
  {
    start: "2026-09",
    end: null,
    quoi: { fr: "Analyste économique, allocation d’actif", en: "Economic Analyst, Asset Allocation" },
    ou: { fr: "Fonds BNI-HEC Montréal, zone américaine", en: "Fonds BNI-HEC Montréal, covering the United States" },
  },
  {
    start: "2026-12-15",
    end: null,
    quoi: { fr: "Projet supervisé sur les marchés prédictifs", en: "Supervised project on prediction markets" },
    ou: { fr: "HEC Montréal, avec le prof. Anthony Sanford", en: "HEC Montréal, with Prof. Anthony Sanford" },
    lien: "/projets/marches-predictifs-macro",
  },
  {
    start: "2026-11-19",
    end: "2027-02-24",
    quoi: { fr: "CFA Institute Research Challenge", en: "CFA Institute Research Challenge" },
    ou: { fr: "Équipe représentant HEC Montréal", en: "Team representing HEC Montréal" },
    lien: "/projets/cfa-research-challenge",
  },
  {
    start: "2027-01-05",
    end: "2027-04-30",
    quoi: {
      fr: "Stagiaire, Gestion des risques Marché des capitaux et Trésorerie",
      en: "Intern, Capital Markets and Treasury Risk Management",
    },
    ou: { fr: "Banque Nationale du Canada, janvier à avril 2027", en: "National Bank of Canada, January to April 2027" },
  },
];

function StatusTag({ s }: { s: Status }) {
  const t = useT();
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[0.75rem] font-bold ${s === "current" ? "bg-white text-accent" : "border border-white/70 text-white"}`}
    >
      {t(ui.status[s])}
    </span>
  );
}

export default function HomeView({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();
  const today = useToday();
  const [latest] = notes;

  const rows = maintenant
    .map((m) => ({ m, s: statusOf(m.start, m.end, today) }))
    .filter((r) => r.s !== "past")
    .sort((a, b) => (a.s === b.s ? 0 : a.s === "current" ? -1 : 1));

  return (
    <>
      <Hero
        skyline
        title="Hamza Benmessaoud"
        lead={
          <>
            <p className="font-semibold text-ink">{t(ui.home.role)}</p>
            <p className="mt-2">{t(ui.home.pitch)}</p>
          </>
        }
        actions={
          <>
            <Link href="/projets" className="btn btn-accent">
              {t(ui.home.seeProjects)}
            </Link>
            <Link href="/cv" className="btn btn-line">
              {t(ui.home.seeCv)}
            </Link>
            <a href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer noopener" className="a px-2">
              LinkedIn
            </a>
          </>
        }
      />

      {rows.length ? (
        <Band title={t(ui.home.now)} tone="blue">
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {rows.map(({ m, s }) => (
              <li key={m.quoi.fr} className="border-t-2 border-white/40 pt-5">
                <StatusTag s={s} />
                <p className="mt-3 text-[1.125rem] font-bold leading-snug">
                  {m.lien ? (
                    <Link href={m.lien} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
                      {t(m.quoi)}
                    </Link>
                  ) : (
                    t(m.quoi)
                  )}
                </p>
                <p className="mt-1.5 text-[0.9375rem] leading-snug text-white/85">{t(m.ou)}</p>
              </li>
            ))}
          </ul>
        </Band>
      ) : null}

      <Band
        title={t(ui.home.projects)}
        more={
          <Link href="/projets" className="a">
            {t(ui.home.allProjects)} ({projets.length})
          </Link>
        }
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <li key={p.slug}>
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </Band>

      {latest ? (
        <Band
          title={t(ui.home.revue)}
          tone="grey"
          more={
            notes.length > 1 ? (
              <Link href="/revue" className="a">
                {t(ui.home.allNotes)}
              </Link>
            ) : null
          }
        >
          <Link href={`/revue/${latest.slug}`} className="card group grid! gap-8 p-0! md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="flex flex-col p-6 md:p-10">
              <p className="text-[0.875rem] font-semibold text-accent">
                {latest.dateLabel}
                {lang === "en" ? ` (${t(ui.revue.frenchOnly)})` : ""}
              </p>
              <h3 className="mt-3 text-[1.625rem] font-bold leading-tight text-ink transition-colors duration-200 group-hover:text-accent md:text-[2rem]">
                {latest.titre}
              </h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-body">{latest.resume}</p>
              <p className="mt-auto pt-6 font-bold text-accent">
                {t(ui.home.readNote)}
                <span className="ml-3 font-normal text-grey">
                  {latest.minutes} {t(ui.revue.minutes)}
                </span>
              </p>
            </div>
            {latest.image ? (
              <div className="flex items-center justify-center border-t border-line bg-white p-6 md:border-l md:border-t-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={latest.image} alt="" className="h-auto w-full max-w-[30rem]" />
              </div>
            ) : null}
          </Link>
        </Band>
      ) : null}
    </>
  );
}
