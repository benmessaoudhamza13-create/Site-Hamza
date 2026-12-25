import type { L } from "@/lib/i18n";

/**
 * Parcours affiché dans le graphique de la page « Mon parcours » et dans le
 * bloc « En ce moment » de l'accueil.
 *
 * Dates : "AAAA-MM" ou "AAAA-MM-JJ". `start: null` = commencé avant le début
 * du graphique ; `end: null` = toujours en cours. Le statut (terminé, en cours,
 * à venir) est calculé tout seul à partir de la date du jour.
 */

export type Groupe = "formation" | "experience" | "projets";

export type Etape = {
  id: string;
  groupe: Groupe;
  titre: L;
  org: L;
  start: string | null;
  end: string | null;
  /** Événement ponctuel (compétition, finale) plutôt qu'une période. */
  point?: boolean;
  dateLabel: L;
  details?: L<string[]>;
  /** Note de bas de ligne, affichée sous les détails. */
  note?: L;
  /** Lien vers la fiche projet correspondante. */
  lien?: string;
  /** Rang dans le bloc « En ce moment » de l'accueil (absent = pas affiché). */
  maintenant?: number;
};

export const parcours: Etape[] = [
  // Formation
  {
    id: "baa",
    groupe: "formation",
    titre: {
      fr: "B.A.A., Finance et Économie appliquée",
      en: "B.B.A., Finance & Applied Economics",
    },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    start: null,
    end: "2025-12",
    dateLabel: { fr: "Diplômé en 2025", en: "Graduated in 2025" },
    details: {
      fr: [
        "Cours marquants : économétrie, diagnostic financier, gestion de portefeuille, options et contrats à terme.",
        "Échange au Tecnológico de Monterrey, au Mexique, avec une bourse de mobilité.",
      ],
      en: [
        "Key courses: econometrics, financial diagnostics, portfolio management, options and futures.",
        "Exchange at Tecnológico de Monterrey, Mexico, on a mobility scholarship.",
      ],
    },
    note: {
      fr: "Avant HEC, à Polytechnique Montréal : année préparatoire complétée, puis un semestre en génie civil, avant de transférer en finance à HEC.",
      en: "Before HEC, at Polytechnique Montréal: completed the preparatory year and one semester of Civil Engineering before transferring to Finance at HEC.",
    },
  },
  {
    id: "msc",
    groupe: "formation",
    titre: { fr: "M.Sc., Finance de marché", en: "M.Sc., Market Finance" },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    start: "2026-01",
    end: null,
    dateLabel: { fr: "Depuis l’hiver 2026", en: "Since winter 2026" },
    details: {
      fr: [
        "Cours pertinents : méthodes économétriques en finance, finance empirique, évaluation des produits dérivés, théorie des marchés des capitaux, finance d’entreprise (F&A, évaluation avec effet de levier, structure du capital).",
        "Projet supervisé avec le prof. Anthony Sanford, sur les marchés prédictifs.",
      ],
      en: [
        "Relevant courses: econometric methods in finance, empirical finance, derivatives valuation, capital markets theory, corporate finance (M&A, leveraged valuation, capital structure).",
        "Supervised project with Prof. Anthony Sanford, on prediction markets.",
      ],
    },
  },

  // Expérience
  {
    id: "fbngp",
    groupe: "experience",
    titre: {
      fr: "Programme de stage FBNGP, Gestion de patrimoine",
      en: "NBFWM Internship Program, Wealth Management",
    },
    org: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    start: "2025-05",
    end: "2026-05",
    dateLabel: { fr: "Été 2025 à mai 2026", en: "Summer 2025 to May 2026" },
    details: {
      fr: [
        "Temps plein l’été, puis temps partiel pendant les études.",
        "Pilotage de la transition d’Axonify vers Propulsion Carrière dans le réseau FBNGP : 850 conseillers en placement touchés, temps de mise en poste réduit d’environ 10 %.",
        "Défi de gestion d’actifs de la cohorte : allocation aux marchés émergents et gouvernance de l’équipe.",
      ],
      en: [
        "Full-time in the summer, then part-time during studies.",
        "Led the rollout of a new training platform across the NBFWM network: 850 investment advisors reached, onboarding time cut by about 10%.",
        "Cohort asset management challenge: emerging markets allocation and team governance.",
      ],
    },
    lien: "/projets#defi-bnc",
  },
  {
    id: "fonds-bni",
    groupe: "experience",
    titre: {
      fr: "Analyste économique, allocation d’actif",
      en: "Economic Analyst, Asset Allocation",
    },
    org: { fr: "Fonds BNI-HEC Montréal", en: "Fonds BNI-HEC Montréal" },
    start: "2026-09",
    end: null,
    dateLabel: { fr: "Depuis l’automne 2026", en: "Since fall 2026" },
    details: {
      fr: [
        "Analyste macro pour la zone américaine.",
        "Présentations macro à l’équipe et participation aux décisions d’allocation stratégique (80 %) et tactique (20 %).",
        "Portefeuille multi-actifs réel de plus de 8 M$, géré par des étudiants.",
      ],
      en: [
        "Macro analyst covering the United States.",
        "Macro presentations to the team and direct participation in strategic (80%) and tactical (20%) allocation decisions.",
        "Real multi-asset portfolio of more than $8M, managed by students.",
      ],
    },
    maintenant: 1,
  },
  {
    id: "auxiliaire",
    groupe: "experience",
    titre: {
      fr: "Auxiliaire d’enseignement, Options et contrats à terme (FINA 20210)",
      en: "Teaching Assistant, Options and Futures (FINA 20210)",
    },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    start: "2026-09",
    end: "2026-12",
    dateLabel: { fr: "Automne 2026", en: "Fall 2026" },
    details: {
      fr: [
        "Accompagnement des étudiants, correction des devoirs et des examens.",
        "Environ 400 étudiants répartis sur 6 sections, sous la supervision du prof. Aboul-Enein.",
      ],
      en: [
        "Student support and grading of assignments and exams.",
        "About 400 students across 6 sections, under the supervision of Prof. Aboul-Enein.",
      ],
    },
  },
  {
    id: "bnc-risques",
    groupe: "experience",
    titre: {
      fr: "Stagiaire, Gestion des risques Marché des capitaux et Trésorerie",
      en: "Intern, Capital Markets and Treasury Risk Management",
    },
    org: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    start: "2027-01-05",
    end: "2027-04-30",
    dateLabel: { fr: "Janvier à avril 2027", en: "January to April 2027" },
    maintenant: 4,
  },

  // Projets et compétitions
  {
    id: "dollarama",
    groupe: "projets",
    titre: {
      fr: "Stock pitch ESG Dollarama, 2e place",
      en: "Dollarama ESG stock pitch, 2nd place",
    },
    org: { fr: "Club IRQ et Finance Montréal", en: "Club IRQ and Finance Montréal" },
    start: "2026-02-11",
    end: "2026-02-11",
    point: true,
    dateLabel: { fr: "Février 2026", en: "February 2026" },
    lien: "/projets#dollarama-esg",
  },
  {
    id: "mibs",
    groupe: "projets",
    titre: {
      fr: "Finaliste, Montreal Investment Banking Showcase (MIBS)",
      en: "Finalist, Montreal Investment Banking Showcase (MIBS)",
    },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    start: "2026-11",
    end: "2026-11",
    point: true,
    dateLabel: { fr: "Novembre 2026", en: "November 2026" },
  },
  {
    id: "cfa-rc",
    groupe: "projets",
    titre: {
      fr: "CFA Institute Research Challenge",
      en: "CFA Institute Research Challenge",
    },
    org: { fr: "Équipe représentant HEC Montréal", en: "Team representing HEC Montréal" },
    start: "2026-11-19",
    end: "2027-02-24",
    dateLabel: { fr: "Novembre 2026 à février 2027", en: "November 2026 to February 2027" },
    details: {
      fr: [
        "Rapport de recherche actions sur une société canadienne cotée, défendu devant un jury.",
        "Finale locale le 24 février 2027.",
      ],
      en: [
        "Equity research report on a listed Canadian company, defended before a jury.",
        "Local final on February 24, 2027.",
      ],
    },
    lien: "/projets#cfa-research-challenge",
    maintenant: 3,
  },
  {
    id: "projet-supervise",
    groupe: "projets",
    titre: {
      fr: "Projet supervisé : marchés prédictifs et couverture macro",
      en: "Supervised project: prediction markets and macro hedging",
    },
    org: {
      fr: "HEC Montréal, avec le prof. Anthony Sanford",
      en: "HEC Montréal, with Prof. Anthony Sanford",
    },
    start: "2026-12-15",
    end: null,
    dateLabel: { fr: "Depuis décembre 2026", en: "Since December 2026" },
    lien: "/projets#marches-predictifs-macro",
    maintenant: 2,
  },
];
