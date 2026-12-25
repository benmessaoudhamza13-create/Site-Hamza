import type { L } from "@/lib/i18n";

/**
 * Expérience et formation affichées sur l'accueil, du plus récent au plus ancien.
 *
 * `start` / `end` : "AAAA-MM" ou "AAAA-MM-JJ" (end: null = toujours en cours).
 * Ils servent à afficher « En cours » ou « À venir » automatiquement selon la
 * date du jour ; `periode` est le texte affiché dans la colonne de gauche.
 */
export type Poste = {
  id: string;
  periode: L;
  start: string | null;
  end: string | null;
  titre: L;
  org: L;
  resume: L;
  tags: L<string[]>;
};

export const experience: Poste[] = [
  {
    id: "bnc-risques",
    periode: { fr: "Janv. – avr. 2027", en: "Jan – Apr 2027" },
    start: "2027-01-05",
    end: "2027-04-30",
    titre: {
      fr: "Stagiaire, Gestion des risques Marché des capitaux et Trésorerie",
      en: "Intern, Capital Markets and Treasury Risk Management",
    },
    org: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    resume: {
      fr: "Stage à temps plein à l’hiver 2027, au sein de l’équipe de gestion des risques des marchés des capitaux et de la trésorerie.",
      en: "Full-time internship in winter 2027, with the capital markets and treasury risk management team.",
    },
    tags: {
      fr: ["Risque de marché", "Marchés des capitaux", "Trésorerie"],
      en: ["Market risk", "Capital markets", "Treasury"],
    },
  },
  {
    id: "fonds-bni",
    periode: { fr: "2026 – auj.", en: "2026 – Present" },
    start: "2026-09",
    end: null,
    titre: { fr: "Analyste économique, allocation d’actif", en: "Economic Analyst, Asset Allocation" },
    org: { fr: "Fonds BNI-HEC Montréal", en: "Fonds BNI-HEC Montréal" },
    resume: {
      fr: "Analyste macro pour la zone américaine. Je présente mes thèses à l’équipe et je participe aux décisions d’allocation stratégique (80 %) et tactique (20 %) d’un portefeuille multi-actifs réel de plus de 8 M$, géré par des étudiants.",
      en: "Macro analyst covering the United States. I present my theses to the team and take part in the strategic (80%) and tactical (20%) allocation decisions of a real multi-asset portfolio of more than $8M, managed by students.",
    },
    tags: {
      fr: ["Macro", "Allocation d’actif", "Zone américaine", "Multi-actifs"],
      en: ["Macro", "Asset allocation", "United States", "Multi-asset"],
    },
  },
  {
    id: "auxiliaire",
    periode: { fr: "Automne 2026", en: "Fall 2026" },
    start: "2026-09",
    end: "2026-12",
    titre: { fr: "Auxiliaire d’enseignement", en: "Teaching Assistant" },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    resume: {
      fr: "Options et contrats à terme (FINA 20210), sous la supervision du prof. Aboul-Enein. Accompagnement des étudiants et correction des devoirs et des examens, pour environ 400 étudiants répartis sur 6 sections.",
      en: "Options and Futures (FINA 20210), under the supervision of Prof. Aboul-Enein. Student support and grading of assignments and exams for about 400 students across 6 sections.",
    },
    tags: {
      fr: ["Options", "Contrats à terme", "Produits dérivés"],
      en: ["Options", "Futures", "Derivatives"],
    },
  },
  {
    id: "fbngp",
    periode: { fr: "2025 – 2026", en: "2025 – 2026" },
    start: "2025-05",
    end: "2026-05",
    titre: {
      fr: "Stagiaire, programme FBNGP, Gestion de patrimoine",
      en: "Intern, NBFWM Program, Wealth Management",
    },
    org: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    resume: {
      fr: "Temps plein l’été, puis temps partiel pendant les études. J’ai piloté la transition d’Axonify vers Propulsion Carrière dans le réseau : 850 conseillers en placement touchés, temps de mise en poste réduit d’environ 10 %. Au défi de gestion d’actifs de la cohorte, j’étais responsable de l’allocation aux marchés émergents et de la gouvernance de l’équipe.",
      en: "Full-time in the summer, then part-time during studies. I led the rollout of a new training platform across the network: 850 investment advisors reached, onboarding time cut by about 10%. In the cohort’s asset management challenge, I was responsible for the emerging markets allocation and the team’s governance.",
    },
    tags: {
      fr: ["Gestion de patrimoine", "Gestion de projet", "Marchés émergents"],
      en: ["Wealth management", "Project management", "Emerging markets"],
    },
  },
];

export const formation: Poste[] = [
  {
    id: "msc",
    periode: { fr: "2026 – auj.", en: "2026 – Present" },
    start: "2026-01",
    end: null,
    titre: { fr: "M.Sc. Finance de marché", en: "M.Sc. Market Finance" },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    resume: {
      fr: "Cours pertinents : méthodes économétriques en finance, finance empirique, évaluation des produits dérivés, théorie des marchés des capitaux, finance d’entreprise. Projet supervisé avec le prof. Anthony Sanford, sur les marchés prédictifs.",
      en: "Relevant courses: econometric methods in finance, empirical finance, derivatives valuation, capital markets theory, corporate finance. Supervised project with Prof. Anthony Sanford, on prediction markets.",
    },
    tags: {
      fr: ["Économétrie", "Finance empirique", "Produits dérivés", "Finance d’entreprise"],
      en: ["Econometrics", "Empirical finance", "Derivatives", "Corporate finance"],
    },
  },
  {
    id: "baa",
    periode: { fr: "Diplômé en 2025", en: "Graduated 2025" },
    start: null,
    end: "2025-12",
    titre: { fr: "B.A.A. Finance et Économie appliquée", en: "B.B.A. Finance & Applied Economics" },
    org: { fr: "HEC Montréal", en: "HEC Montréal" },
    resume: {
      fr: "Double spécialisation. Échange au Tecnológico de Monterrey, au Mexique, avec une bourse de mobilité. Avant HEC, à Polytechnique Montréal : année préparatoire complétée, puis un semestre en génie civil, avant de transférer en finance à HEC.",
      en: "Double specialization. Exchange at Tecnológico de Monterrey, Mexico, on a mobility scholarship. Before HEC, at Polytechnique Montréal: completed the preparatory year and one semester of Civil Engineering before transferring to Finance at HEC.",
    },
    tags: {
      fr: ["Économétrie", "Gestion de portefeuille", "Options", "Échange"],
      en: ["Econometrics", "Portfolio management", "Options", "Exchange"],
    },
  },
];
