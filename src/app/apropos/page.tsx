"use client";

import CvButton from "@/components/CvButton";
import PathChart from "@/components/PathChart";
import { useT, type L } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

const l = (fr: string, en: string): L => ({ fr, en });

const competences: { nom: L; detail: L }[] = [
  {
    nom: l("Macro et allocation", "Macro and allocation"),
    detail: l(
      "Thèses macro et décisions d’allocation au Fonds BNI-HEC Montréal. Notes publiées dans la revue macro, avec un cadre IS-LM.",
      "Macro theses and allocation decisions at the Fonds BNI-HEC Montréal. Notes published in the macro review, using an IS-LM framework.",
    ),
  },
  {
    nom: l("Économétrie", "Econometrics"),
    detail: l(
      "ACP, MCO avec erreurs robustes, séries temporelles (AR, VAR, tests ADF), bootstrap, VaR et Expected Shortfall.",
      "PCA, OLS with robust errors, time series (AR, VAR, ADF tests), bootstrap, VaR and Expected Shortfall.",
    ),
  },
  {
    nom: l("Évaluation", "Valuation"),
    detail: l(
      "DCF en 3 phases et MEDAF (BlackBerry), DCF avec intégration ESG (Dollarama), comparables boursiers.",
      "3-phase DCF and CAPM (BlackBerry), DCF with ESG integration (Dollarama), trading comparables.",
    ),
  },
  {
    nom: l("Outils", "Tools"),
    detail: l(
      "Python, R, terminal Bloomberg (certification Bloomberg Market Concepts).",
      "Python, R, Bloomberg Terminal (Bloomberg Market Concepts certification).",
    ),
  },
];

const engagement: { titre: L; texte: L }[] = [
  {
    titre: l("Campagne pour le CHU Sainte-Justine", "CHU Sainte-Justine campaign"),
    texte: l(
      "Un encan caritatif organisé sur un été, avec des lots obtenus auprès d’organisations comme les Canadiens de Montréal et Air Canada. 38 000 $ amassés pour des jeunes vivant avec un handicap.",
      "A charity auction organized over one summer, with prizes donated by organizations such as the Montreal Canadiens and Air Canada. $38,000 raised for young people living with disabilities.",
    ),
  },
  {
    titre: l("Implication à HEC", "Involvement at HEC"),
    texte: l(
      "Président de groupe. Chargé de visibilité à l’ASGC. Ambassadeur HEC (MaCarrière).",
      "Class President. Visibility Officer at ASGC. HEC Ambassador (MaCarrière).",
    ),
  },
  {
    titre: l("Bénévolat", "Volunteering"),
    texte: l(
      "Fondation Marie-Vincent. Distribution alimentaire avec Mission Bon Accueil et Moisson Rive-Sud.",
      "Fondation Marie-Vincent. Food distribution with Mission Bon Accueil and Moisson Rive-Sud.",
    ),
  },
  {
    titre: l("Sport", "Sport"),
    texte: l(
      "Triathlon, Hyrox et Spartan Race. Une finale interfacultés de soccer.",
      "Triathlon, Hyrox and Spartan Race. An inter-faculty soccer final.",
    ),
  },
];

export default function ParcoursPage() {
  const t = useT();

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
      <header className="max-w-3xl">
        <h1 className="h1">{t(ui.parcours.title)}</h1>
        <p className="lead mt-5">{t(ui.parcours.intro)}</p>
        <div className="mt-8">
          <CvButton className="btn btn-primary" />
        </div>
      </header>

      <section className="mt-16" aria-labelledby="graphique">
        <h2 id="graphique" className="h2">
          {t(ui.parcours.chartTitle)}
        </h2>
        <PathChart />
      </section>

      <section className="mt-20 grid gap-x-14 gap-y-10 border-t-2 border-ink pt-4 md:grid-cols-12" aria-labelledby="competences">
        <h2 id="competences" className="h2 md:col-span-4">
          {t(ui.parcours.skillsTitle)}
        </h2>
        <div className="md:col-span-8">
          <dl>
            {competences.map((c) => (
              <div key={c.nom.fr} className="grid gap-x-8 gap-y-1 border-b border-rule py-4 first:pt-1 sm:grid-cols-[10rem_1fr]">
                <dt className="font-medium">{t(c.nom)}</dt>
                <dd className="reading text-ink-2">{t(c.detail)}</dd>
              </div>
            ))}
            <div className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="font-medium">{t(ui.parcours.languagesTitle)}</dt>
              <dd className="reading text-ink-2">{t(ui.parcours.languages)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mt-16 grid gap-x-14 gap-y-10 border-t-2 border-ink pt-4 md:grid-cols-12" aria-labelledby="engagement">
        <h2 id="engagement" className="h2 md:col-span-4">
          {t(ui.parcours.engagementTitle)}
        </h2>
        <div className="grid gap-x-10 sm:grid-cols-2 md:col-span-8">
          {engagement.map((e) => (
            <div key={e.titre.fr} className="border-b border-rule py-4 sm:[&:nth-child(-n+2)]:pt-1">
              <h3 className="h3">{t(e.titre)}</h3>
              <p className="reading mt-1.5 text-ink-2">{t(e.texte)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
