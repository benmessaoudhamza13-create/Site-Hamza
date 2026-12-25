"use client";

import Link from "next/link";
import { projets } from "@/data/projets";
import type { NoteMeta } from "@/lib/revue";
import { statusOf, useToday, type Status } from "@/lib/dates";
import { useLang, useT, type L } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero, Row, Rows } from "@/components/blocks";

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
    <span className={`mr-2 inline-block text-[0.8125rem] font-bold uppercase tracking-wide ${s === "current" ? "text-accent" : "text-[#8f5a12]"}`}>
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
      <Hero skyline>
        {t(ui.home.hello)}
        <span className="text-accent">{t(ui.home.accent)}</span>.
      </Hero>

      <Rows>
        <Row label={t(ui.home.intro)}>
          {lang === "fr" ? (
            <p>
              Je suis candidat à la M.Sc. en finance de marché à HEC Montréal et analyste économique au{" "}
              <strong>Fonds BNI-HEC Montréal</strong>. Ce site est un petit coin du Web où je range les projets dont je
              suis fier, mes notes macro et mon parcours. Pour en savoir plus sur moi, voyez la page{" "}
              <Link href="/apropos" className="a">
                À propos
              </Link>
              .
            </p>
          ) : (
            <p>
              I’m an M.Sc. candidate in Market Finance at HEC Montréal and an economic analyst at the{" "}
              <strong>Fonds BNI-HEC Montréal</strong>. This site is a small corner of the Web where I keep the projects
              I’m proud of, my macro notes and my path. To learn more about me, see the{" "}
              <Link href="/apropos" className="a">
                About
              </Link>{" "}
              page.
            </p>
          )}
        </Row>

        {rows.length ? (
          <Row label={t(ui.home.now)}>
            <ul className="space-y-4">
              {rows.map(({ m, s }) => (
                <li key={m.quoi.fr}>
                  <StatusTag s={s} />
                  {m.lien ? (
                    <Link href={m.lien} className="a">
                      {t(m.quoi)}
                    </Link>
                  ) : (
                    <strong>{t(m.quoi)}</strong>
                  )}
                  <span className="block">{t(m.ou)}</span>
                </li>
              ))}
            </ul>
          </Row>
        ) : null}

        <Row label={t(ui.home.projects)} line>
          <ul className="space-y-7">
            {featured.map((p) => (
              <li key={p.slug}>
                <strong>{t(p.titre)}</strong> <span>({p.annee})</span>
                <span className="block">{t(p.resultat)}.</span>
                <Link href={`/projets/${p.slug}`} className="a mt-1 inline-block">
                  {t(ui.home.seeProject)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="pt-4">
            <Link href="/projets" className="btn btn-accent">
              {t(ui.home.allProjects)}
            </Link>
          </div>
        </Row>

        {latest ? (
          <Row label={t(ui.home.revue)} line>
            <p>
              <strong>{latest.titre}</strong> <span>({latest.dateLabel})</span>
              {lang === "en" ? <span className="ml-2 text-sm">{t(ui.revue.frenchOnly)}</span> : null}
            </p>
            <p>{latest.resume}</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href={`/revue/${latest.slug}`} className="a">
                {t(ui.home.readNote)}
              </Link>
              {notes.length > 1 ? (
                <Link href="/revue" className="a">
                  {t(ui.home.allNotes)}
                </Link>
              ) : null}
            </p>
          </Row>
        ) : null}

        <Row label={t(ui.home.links)} line>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            <li>
              <a className="a" href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="a" href="mailto:hamza.ben-messaoud@hec.ca">
                hamza.ben-messaoud@hec.ca
              </a>
            </li>
            <li>
              <a className="a" href={`/documents/Hamza_CV_${lang.toUpperCase()}.pdf`} target="_blank" rel="noreferrer noopener">
                {t(ui.apropos.cvLink)}
              </a>
            </li>
          </ul>
        </Row>
      </Rows>
    </>
  );
}
