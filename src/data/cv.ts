import type { L } from "@/lib/i18n";

/**
 * Contenu de la page CV (/cv) et des PDF générés à partir d’elle
 * (`npm run cv:pdf`). Une seule source : modifier ici, puis régénérer les PDF.
 *
 * `debut` / `fin` (AAAA-MM ou AAAA-MM-JJ) servent seulement à afficher
 * « À venir » ou « En cours » sur la page web ; le PDF n’affiche que `periode`.
 */

export type Entree = {
  titre: L;
  lieu: L;
  periode: L;
  debut?: string;
  fin?: string;
  lien?: string;
  /** Sigle affiché dans la pastille ronde de l’accueil (TCC, BNC, HEC…). */
  sigle?: string;
  points?: L<string[]>;
};

export type Ligne = { label: L; texte: L; lien?: string };

export const coordonnees = {
  telephone: "438 630-1061",
  courriel: "hamza.ben-messaoud@hec.ca",
  linkedin: "linkedin.com/in/hamza-benmessaoud",
  langues: { fr: "Français, anglais, arabe, espagnol", en: "French, English, Arabic, Spanish" } as L,
};

export const pdf: L = {
  fr: "/documents/Hamza_Benmessaoud_CV.pdf",
  en: "/documents/Hamza_Benmessaoud_CV_EN.pdf",
};

export const profil: L = {
  fr: "Candidat à la maîtrise en finance de marché à HEC Montréal, avec une double formation en finance et économie appliquée. Ce qui m’anime, c’est la rigueur derrière la construction d’une conviction d’investissement et sa traduction en décision de portefeuille. Comme analyste économique au Fonds BNI-HEC Montréal, je présente des thèses macro à l’équipe et je participe aux décisions d’allocation stratégique et tactique d’un portefeuille multi-actifs réel. Mes projets de valorisation et d’économétrie appliquée complètent cette approche par une base fondamentale et quantitative solide.",
  en: "Master’s candidate in Market Finance at HEC Montréal, with a dual background in finance and applied economics. What drives me is the rigor behind building an investment conviction and turning it into a portfolio decision. As Economic Analyst at the Fonds BNI-HEC Montréal, I present macro theses to the team and take part in strategic and tactical allocation decisions for a real multi-asset portfolio. My valuation and applied econometrics projects add a solid fundamental and quantitative base to this approach.",
};

export const formation: Entree[] = [
  {
    titre: { fr: "M.Sc. Finance de marché", en: "M.Sc. Market Finance" },
    sigle: "HEC",
    lieu: { fr: "HEC Montréal", en: "HEC Montréal" },
    periode: { fr: "Fin prévue déc. 2027", en: "Expected Dec. 2027" },
    points: {
      fr: [
        "GPA 3,85/4,3",
        "Cours pertinents : Méthodes économétriques en finance, Finance empirique, Évaluation des produits dérivés, Théorie des marchés des capitaux, Finance d’entreprise (FINA 60222)",
        "Projet supervisé avec le prof. Anthony Sanford (en cours) : les marchés prédictifs comme outil de couverture macro face à l’or, au pétrole et aux taux",
      ],
      en: [
        "GPA 3.85/4.3",
        "Relevant coursework: Econometric Methods in Finance, Empirical Finance, Derivatives Valuation, Capital Markets Theory, Corporate Finance (FINA 60222)",
        "Supervised project with Prof. Anthony Sanford (in progress): prediction markets as a macro hedging tool against gold, oil and rates",
      ],
    },
  },
  {
    titre: {
      fr: "B.A.A., spécialisations Finance et Économie appliquée",
      en: "B.B.A., Finance & Applied Economics",
    },
    lieu: { fr: "HEC Montréal", en: "HEC Montréal" },
    sigle: "HEC",
    periode: { fr: "2025", en: "2025" },
    points: {
      fr: [
        "Économétrie, Diagnostic financier, Gestion de portefeuille, Options et contrats à terme",
        "Échange au Tecnológico de Monterrey, au Mexique (bourse de mobilité)",
      ],
      en: [
        "Econometrics, Financial Diagnostics, Portfolio Management, Options and Futures",
        "Exchange at Tecnológico de Monterrey, Mexico (Mobility Scholarship)",
      ],
    },
  },
];

export const experience: Entree[] = [
  {
    titre: { fr: "Stagiaire, Répartition d’actifs", en: "Intern, Asset Allocation" },
    sigle: "TCC",
    lieu: { fr: "Trans-Canada Capital", en: "Trans-Canada Capital" },
    periode: { fr: "Été 2027", en: "Summer 2027" },
    debut: "2027-05-03",
    fin: "2027-08",
  },
  {
    titre: {
      fr: "Stagiaire, Gestion des risques Marché des capitaux et Trésorerie",
      en: "Intern, Capital Markets and Treasury Risk Management",
    },
    lieu: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    sigle: "BNC",
    periode: { fr: "Hiver 2027", en: "Winter 2027" },
    debut: "2027-01-05",
    fin: "2027-04-30",
  },
  {
    titre: { fr: "Analyste économique, Allocation d’actif", en: "Economic Analyst, Asset Allocation" },
    sigle: "BNI",
    lieu: { fr: "Fonds BNI-HEC Montréal", en: "Fonds BNI-HEC Montréal" },
    periode: { fr: "Automne 2026 – Présent", en: "Fall 2026 – Present" },
    points: {
      fr: [
        "Présentation de thèses macro à l’équipe (zone américaine) et participation aux décisions d’allocation stratégique (80 %) et tactique (20 %) d’un portefeuille multi-actifs réel (8 M$+ d’actifs sous gestion)",
      ],
      en: [
        "Present macro theses to the team (U.S. coverage) and take part in strategic (80%) and tactical (20%) allocation decisions for a real multi-asset portfolio ($8M+ AUM)",
      ],
    },
  },
  {
    titre: {
      fr: "Auxiliaire d’enseignement, Options et contrats à terme (FINA 20210)",
      en: "Teaching Assistant, Options and Futures (FINA 20210)",
    },
    lieu: { fr: "HEC Montréal", en: "HEC Montréal" },
    sigle: "HEC",
    periode: { fr: "Automne 2026", en: "Fall 2026" },
    points: {
      fr: [
        "Accompagnement des étudiants et correction des devoirs et examens pour environ 400 étudiants répartis sur 6 sections, sous la supervision du prof. Aboul-Enein",
      ],
      en: [
        "Support students and grade assignments and exams for approximately 400 students across 6 sections, under the supervision of Prof. Aboul-Enein",
      ],
    },
  },
  {
    titre: {
      fr: "Programme de stage FBNGP, Gestion de patrimoine",
      en: "NBFWM Internship Program, Wealth Management",
    },
    lieu: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    sigle: "BNC",
    periode: { fr: "Été 2025 – Mai 2026", en: "Summer 2025 – May 2026" },
    points: {
      fr: [
        "Piloté la transition d’Axonify vers Propulsion Carrière à l’échelle du réseau FBNGP, touchant 850 conseillers en placement : réduction estimée de 10 % du temps de mise en poste par rapport à l’ancien format",
      ],
      en: [
        "Led the rollout of a new technical training platform across the network, reaching 850 investment advisors: an estimated 10% reduction in onboarding time versus the previous format",
      ],
    },
  },
];

export const projets: Entree[] = [
  {
    titre: { fr: "CFA Institute Research Challenge", en: "CFA Institute Research Challenge" },
    lieu: { fr: "Équipe représentant HEC Montréal", en: "Team representing HEC Montréal" },
    periode: { fr: "2026-2027", en: "2026-2027" },
    debut: "2026-11-19",
    fin: "2027-02-24",
    lien: "/projets/cfa-research-challenge",
  },
  {
    titre: { fr: "Montreal Investment Banking Showcase (MIBS)", en: "Montreal Investment Banking Showcase (MIBS)" },
    lieu: { fr: "Finaliste", en: "Finalist" },
    periode: { fr: "Nov. 2026", en: "Nov. 2026" },
  },
  {
    titre: {
      fr: "Défi de gestion d’actifs BNC : allocation marchés émergents et gouvernance",
      en: "NBC Asset Management Challenge: Emerging Markets Allocation and Governance",
    },
    lieu: { fr: "Banque Nationale du Canada", en: "National Bank of Canada" },
    periode: { fr: "2025", en: "2025" },
    lien: "/projets/defi-bnc",
    points: {
      fr: [
        "Responsable de l’allocation aux marchés émergents et de la gouvernance de l’équipe, réunions macroéconomiques hebdomadaires ; alpha de 3 % généré en équipe",
      ],
      en: [
        "Responsible for emerging-markets allocation and team governance, weekly macro meetings; 3% alpha generated as a team",
      ],
    },
  },
  {
    titre: {
      fr: "Stock pitchs BlackBerry (vente) et Dollarama (achat, 2e place)",
      en: "BlackBerry (Sell) and Dollarama (Buy, 2nd Place) Stock Pitches",
    },
    lieu: { fr: "HEC Montréal", en: "HEC Montréal" },
    periode: { fr: "2024 et 2026", en: "2024 and 2026" },
    lien: "/projets/dollarama-esg",
    points: {
      fr: [
        "DCF à 3 phases, MEDAF, analyse de sensibilité ; recommandation de vente défendue devant un comité d’experts. Thèse d’achat Dollarama avec intégration ESG : 2e place, jury Club IRQ et Finance Montréal",
      ],
      en: [
        "Three-phase DCF, CAPM, sensitivity analysis; sell recommendation defended before an expert panel. Dollarama buy thesis with ESG integration: 2nd place, IRQ Club and Finance Montréal panel",
      ],
    },
  },
  {
    titre: {
      fr: "Le Canada comme pétro-devise : déterminants macro du CAD/USD",
      en: "Canada as a Petro-Currency: Macro Determinants of CAD/USD",
    },
    lieu: { fr: "HEC Montréal", en: "HEC Montréal" },
    periode: { fr: "2025", en: "2025" },
    lien: "/projets/cad-usd-determinants",
    points: {
      fr: [
        "MCO (erreurs-types robustes HC1, 179 observations mensuelles) : R² ajusté de 63,9 % ; statut de pétro-devise confirmé empiriquement",
      ],
      en: [
        "OLS model (HC1 robust errors, 179 monthly observations): adjusted R² of 63.9%; petro-currency status empirically confirmed",
      ],
    },
  },
  {
    titre: { fr: "Modèle factoriel des devises par ACP", en: "Currency Factor Model via PCA" },
    lieu: { fr: "HEC Montréal", en: "HEC Montréal" },
    periode: { fr: "2026", en: "2026" },
    lien: "/projets/modele-factoriel-devises",
    points: {
      fr: [
        "3 facteurs latents extraits par ACP sur 5 devises, expliquant 86,9 % de la variance ; facteur dollar et cycle financier mondial identifiés et validés",
      ],
      en: [
        "3 latent factors extracted via PCA across 5 currencies, explaining 86.9% of variance; Dollar factor and Global Financial Cycle factor identified and validated",
      ],
    },
  },
];

export const competences: Ligne[] = [
  {
    label: { fr: "Certification", en: "Certification" },
    texte: { fr: "Bloomberg Market Concepts (BMC)", en: "Bloomberg Market Concepts (BMC)" },
  },
  {
    label: { fr: "Analyse et valorisation", en: "Analysis & Valuation" },
    texte: {
      fr: "DCF, multiples, analyse macro, gestion de portefeuille, analyse quantitative",
      en: "DCF, comparables, macro analysis, portfolio management, quantitative analysis",
    },
  },
  {
    label: { fr: "Veille macro personnelle", en: "Personal Macro Tracking" },
    texte: {
      fr: "revue macroéconomique hebdomadaire (cadre IS-LM)",
      en: "weekly macroeconomic review (IS-LM framework)",
    },
    lien: "/revue",
  },
  {
    label: { fr: "Outils", en: "Tools" },
    texte: { fr: "Python, R, Bloomberg Terminal", en: "Python, R, Bloomberg Terminal" },
  },
];

export const implication: Ligne[] = [
  {
    label: { fr: "Leadership", en: "Leadership" },
    texte: {
      fr: "Président de groupe, Chargé de visibilité à l’ASGC, Ambassadeur HEC (MaCarrière)",
      en: "Class President, Visibility Officer at ASGC, HEC Ambassador (MaCarrière)",
    },
  },
  {
    label: { fr: "Campagne CHU Sainte-Justine", en: "CHU Sainte-Justine Fundraising Campaign" },
    texte: { fr: "38 000 $ amassés", en: "$38,000 raised" },
  },
  {
    label: { fr: "Bénévolat", en: "Volunteering" },
    texte: {
      fr: "Fondation Marie-Vincent, Mission Bon Accueil, Moisson Rive-Sud",
      en: "Fondation Marie-Vincent, Mission Bon Accueil, Moisson Rive-Sud",
    },
  },
  {
    label: { fr: "Sports", en: "Sports" },
    texte: { fr: "Triathlon, Hyrox, Spartan Race", en: "Triathlon, Hyrox, Spartan Race" },
  },
];
