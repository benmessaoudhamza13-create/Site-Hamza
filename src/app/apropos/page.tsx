"use client";

import Link from "next/link";
import { statusOf, useToday } from "@/lib/dates";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero, Row, Rows } from "@/components/blocks";

export default function AProposPage() {
  const t = useT();
  const { lang } = useLang();
  const today = useToday();
  const bnc = statusOf("2027-01-05", "2027-04-30", today);
  const cfa = statusOf("2026-11-19", "2027-02-24", today);
  const cv = `/documents/Hamza_CV_${lang.toUpperCase()}.pdf`;
  const fr = lang === "fr";

  return (
    <>
      <Hero skyline size="lg">
        {t(ui.apropos.title)}
      </Hero>

      <Rows>
        <Row label={t(ui.apropos.formation)}>
          {fr ? (
            <>
              <p>
                Je suis candidat à la <strong>M.Sc. en finance de marché</strong> à HEC Montréal depuis l’hiver 2026.
                Les cours qui m’ont le plus servi : méthodes économétriques en finance, finance empirique, évaluation des
                produits dérivés, théorie des marchés des capitaux et finance d’entreprise.
              </p>
              <p>
                Avant, j’ai fait un <strong>B.A.A. à HEC Montréal</strong> avec une double spécialisation en finance et
                en économie appliquée, terminé en 2025, avec un échange au Tecnológico de Monterrey, au Mexique, grâce à
                une bourse de mobilité. Avant HEC, à Polytechnique Montréal : année préparatoire complétée, puis un
                semestre en génie civil, avant de transférer en finance à HEC.
              </p>
            </>
          ) : (
            <>
              <p>
                I’ve been an <strong>M.Sc. candidate in Market Finance</strong> at HEC Montréal since winter 2026. The
                courses that served me most: econometric methods in finance, empirical finance, derivatives valuation,
                capital markets theory and corporate finance.
              </p>
              <p>
                Before that, I completed a <strong>B.B.A. at HEC Montréal</strong> with a double specialization in
                finance and applied economics, in 2025, including an exchange at Tecnológico de Monterrey, Mexico, on a
                mobility scholarship. Before HEC, at Polytechnique Montréal: completed the preparatory year and one
                semester of Civil Engineering before transferring to Finance at HEC.
              </p>
            </>
          )}
        </Row>

        <Row label={t(ui.apropos.interets)}>
          {fr ? (
            <p>
              Bâtir une thèse d’investissement sur des actifs tangibles, comme les matières premières, l’énergie, les
              infrastructures et les taux, dans un cadre macro global, puis la défendre. Mes projets les plus aboutis
              portent sur les devises : les{" "}
              <Link className="a" href="/projets/cad-usd-determinants">
                déterminants du CAD/USD
              </Link>{" "}
              et un{" "}
              <Link className="a" href="/projets/modele-factoriel-devises">
                modèle factoriel du risque de change
              </Link>
              . Ma{" "}
              <Link className="a" href="/revue">
                revue macro
              </Link>{" "}
              suit les banques centrales et les taux.
            </p>
          ) : (
            <p>
              Building an investment thesis on tangible assets, such as commodities, energy, infrastructure and rates,
              within a global macro framework, and then defending it. My most complete projects are about currencies:
              the{" "}
              <Link className="a" href="/projets/cad-usd-determinants">
                drivers of CAD/USD
              </Link>{" "}
              and a{" "}
              <Link className="a" href="/projets/modele-factoriel-devises">
                currency risk factor model
              </Link>
              . My{" "}
              <Link className="a" href="/revue">
                macro notes
              </Link>{" "}
              follow central banks and rates.
            </p>
          )}
        </Row>

        <Row label={t(ui.apropos.maintenant)} line>
          {fr ? (
            <>
              <p>
                Je suis <strong>analyste économique en allocation d’actif au Fonds BNI-HEC Montréal</strong>. J’y couvre
                la zone américaine : je présente mes thèses macro à l’équipe et je participe aux décisions d’allocation
                stratégique (80&#8239;%) et tactique (20&#8239;%) d’un portefeuille multi-actifs réel de plus de
                8&#8239;M$, géré par des étudiants.
              </p>
              <p>
                Je mène un{" "}
                <Link className="a" href="/projets/marches-predictifs-macro">
                  projet supervisé sur les marchés prédictifs
                </Link>{" "}
                avec le prof. Anthony Sanford
                {cfa === "past" ? "." : (
                  <>
                    {" "}et je représente HEC au{" "}
                    <Link className="a" href="/projets/cfa-research-challenge">
                      CFA Institute Research Challenge
                    </Link>
                    .
                  </>
                )}{" "}
                En novembre 2026, mon équipe s’est rendue en finale du Montreal Investment Banking Showcase.
              </p>
              {bnc === "upcoming" ? (
                <p>
                  En janvier 2027, je commence un stage à la <strong>Banque Nationale</strong>, en gestion des risques
                  Marché des capitaux et Trésorerie.
                </p>
              ) : null}
              {bnc === "current" ? (
                <p>
                  Cet hiver, je suis stagiaire à la <strong>Banque Nationale</strong>, en gestion des risques Marché des
                  capitaux et Trésorerie.
                </p>
              ) : null}
            </>
          ) : (
            <>
              <p>
                I’m an <strong>economic analyst in asset allocation at the Fonds BNI-HEC Montréal</strong>. I cover the
                United States: I present my macro theses to the team and take part in the strategic (80%) and tactical
                (20%) allocation decisions of a real multi-asset portfolio of more than $8M, managed by students.
              </p>
              <p>
                I’m working on a{" "}
                <Link className="a" href="/projets/marches-predictifs-macro">
                  supervised project on prediction markets
                </Link>{" "}
                with Prof. Anthony Sanford
                {cfa === "past" ? "." : (
                  <>
                    {" "}and representing HEC at the{" "}
                    <Link className="a" href="/projets/cfa-research-challenge">
                      CFA Institute Research Challenge
                    </Link>
                    .
                  </>
                )}{" "}
                In November 2026, my team reached the final of the Montreal Investment Banking Showcase.
              </p>
              {bnc === "upcoming" ? (
                <p>
                  In January 2027, I start an internship at <strong>National Bank</strong>, in capital markets and treasury
                  risk management.
                </p>
              ) : null}
              {bnc === "current" ? (
                <p>
                  This winter, I’m an intern at <strong>National Bank</strong>, in capital markets and treasury risk
                  management.
                </p>
              ) : null}
            </>
          )}
        </Row>

        <Row label={t(ui.apropos.avant)}>
          {fr ? (
            <>
              <p>
                À l’automne 2026, j’ai été <strong>auxiliaire d’enseignement</strong> en options et contrats à terme
                (FINA 20210), sous la supervision du prof. Aboul-Enein : accompagnement et correction pour environ 400
                étudiants répartis sur 6 sections.
              </p>
              <p>
                De l’été 2025 à mai 2026, j’ai fait le <strong>programme de stage FBNGP</strong>{" "}en gestion de patrimoine à
                la Banque Nationale, à temps plein l’été puis à temps partiel. J’y ai piloté la transition d’Axonify vers
                Propulsion Carrière dans le réseau : 850 conseillers en placement touchés, temps de mise en poste réduit
                d’environ 10&#8239;%. Au{" "}
                <Link className="a" href="/projets/defi-bnc">
                  défi de gestion d’actifs
                </Link>{" "}
                de la cohorte, j’étais responsable de l’allocation aux marchés émergents et de la gouvernance de
                l’équipe.
              </p>
            </>
          ) : (
            <>
              <p>
                In fall 2026, I was a <strong>teaching assistant</strong> in options and futures (FINA 20210), under the
                supervision of Prof. Aboul-Enein: support and grading for about 400 students across 6 sections.
              </p>
              <p>
                From summer 2025 to May 2026, I was in the <strong>NBFWM internship program</strong>{" "}in wealth
                management at National Bank, full-time in the summer then part-time. I led the rollout of a new training
                platform across the network: 850 investment advisors reached, onboarding time cut by about 10%. In the
                cohort’s{" "}
                <Link className="a" href="/projets/defi-bnc">
                  asset management challenge
                </Link>
                , I was responsible for the emerging markets allocation and the team’s governance.
              </p>
            </>
          )}
        </Row>

        <Row label={t(ui.apropos.competences)} line>
          {fr ? (
            <ul className="dash space-y-2">
              <li>
                <strong>Macro et allocation</strong> : thèses macro, décisions d’allocation, cadre IS-LM.
              </li>
              <li>
                <strong>Économétrie</strong> : ACP, MCO robustes, séries temporelles (AR, VAR, tests ADF), bootstrap,
                VaR et Expected Shortfall.
              </li>
              <li>
                <strong>Évaluation</strong> : DCF, MEDAF, comparables, intégration ESG.
              </li>
              <li>
                <strong>Outils</strong> : Python, R, terminal Bloomberg (certification Bloomberg Market Concepts).
              </li>
            </ul>
          ) : (
            <ul className="dash space-y-2">
              <li>
                <strong>Macro and allocation</strong>: macro theses, allocation decisions, IS-LM framework.
              </li>
              <li>
                <strong>Econometrics</strong>: PCA, robust OLS, time series (AR, VAR, ADF tests), bootstrap, VaR and
                Expected Shortfall.
              </li>
              <li>
                <strong>Valuation</strong>: DCF, CAPM, comparables, ESG integration.
              </li>
              <li>
                <strong>Tools</strong>: Python, R, Bloomberg Terminal (Bloomberg Market Concepts certification).
              </li>
            </ul>
          )}
        </Row>

        <Row label={t(ui.apropos.extras)}>
          {fr ? (
            <>
              <p>
                Je vis à Montréal et je parle français, arabe, anglais et espagnol. Ce dont je suis le plus fier en
                dehors des cours : un <strong>encan caritatif pour le CHU Sainte-Justine</strong>, organisé sur un été,
                avec des lots obtenus auprès d’organisations comme les Canadiens de Montréal et Air Canada. Il a amassé
                38&#8239;000&#8239;$ pour des jeunes vivant avec un handicap.
              </p>
              <p>
                Je fais aussi du bénévolat avec la Fondation Marie-Vincent, et en distribution alimentaire avec Mission Bon
                Accueil et Moisson Rive-Sud. À HEC, je suis président de groupe, chargé de visibilité à l’ASGC et
                ambassadeur MaCarrière. Le reste du temps : triathlon, Hyrox, Spartan Race, et une finale interfacultés de
                soccer.
              </p>
            </>
          ) : (
            <>
              <p>
                I live in Montréal and speak French, Arabic, English and Spanish. What I’m proudest of outside class: a{" "}
                <strong>charity auction for the CHU Sainte-Justine</strong>, organized over one summer, with prizes
                donated by organizations such as the Montreal Canadiens and Air Canada. It raised $38,000 for young people
                living with disabilities.
              </p>
              <p>
                I also volunteer with the Fondation Marie-Vincent, and in food distribution with Mission Bon Accueil and
                Moisson Rive-Sud. At HEC, I’m class president, visibility officer at ASGC and a MaCarrière ambassador. The
                rest of the time: triathlon, Hyrox, Spartan Race, and an inter-faculty soccer final.
              </p>
            </>
          )}
        </Row>

        <Row label={t(ui.apropos.cv)} line>
          <a href={cv} target="_blank" rel="noreferrer noopener" className="btn btn-accent">
            {t(ui.apropos.cvLink)}
          </a>
        </Row>
      </Rows>
    </>
  );
}
