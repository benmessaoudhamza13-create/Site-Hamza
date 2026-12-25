import type { L } from "@/lib/i18n";

/** Compétitions, collecte de fonds, implication et sport (frise de l’accueil). */
export type Implication = {
  icone: "trophee" | "medaille" | "coeur" | "groupe" | "sport";
  titre: L;
  quand?: L;
  ou?: L;
  texte: L;
  lien?: string;
};

const N = "\u202f";
const NB = "\u00a0";

export const implication: Implication[] = [
  {
    icone: "trophee",
    titre: { fr: "CFA Institute Research Challenge", en: "CFA Institute Research Challenge" },
    quand: { fr: "2026-2027", en: "2026-2027" },
    ou: { fr: "Équipe représentant HEC Montréal", en: "Team representing HEC Montréal" },
    texte: { fr: "Finale locale le 24 février 2027.", en: "Local final on February 24, 2027." },
    lien: "/projets/cfa-research-challenge",
  },
  {
    icone: "medaille",
    titre: { fr: "Montreal Investment Banking Showcase", en: "Montreal Investment Banking Showcase" },
    quand: { fr: "Novembre 2026", en: "November 2026" },
    ou: { fr: "HEC Montréal", en: "HEC Montréal" },
    texte: { fr: "Finaliste avec mon équipe.", en: "Finalist with my team." },
  },
  {
    icone: "medaille",
    titre: { fr: "Stock pitch Dollarama", en: "Dollarama stock pitch" },
    quand: { fr: "Février 2026", en: "February 2026" },
    ou: { fr: "Club IRQ et Finance Montréal", en: "Club IRQ and Finance Montréal" },
    texte: {
      fr: `2e place, avec une thèse d’achat qui intègre l’analyse ESG.`,
      en: "2nd place, with a buy thesis that integrates ESG analysis.",
    },
    lien: "/projets/dollarama-esg",
  },
  {
    icone: "trophee",
    titre: { fr: "Défi de gestion d’actifs BNC", en: "NBC Asset Management Challenge" },
    quand: { fr: "2025", en: "2025" },
    ou: { fr: "Banque Nationale", en: "National Bank" },
    texte: {
      fr: `Responsable de l’allocation aux marchés émergents et de la gouvernance de l’équipe${N}; alpha de 3${N}% en équipe.`,
      en: "In charge of emerging-markets allocation and team governance; 3% alpha as a team.",
    },
    lien: "/projets/defi-bnc",
  },
  {
    icone: "coeur",
    titre: { fr: "Encan caritatif pour le CHU Sainte-Justine", en: "Charity auction for CHU Sainte-Justine" },
    ou: { fr: "Organisé sur un été", en: "Organized over a summer" },
    texte: {
      fr: `38${N}000${N}$ amassés pour des jeunes vivant avec un handicap, avec des lots obtenus auprès d’organisations comme les Canadiens de Montréal et Air${NB}Canada.`,
      en: "$38,000 raised for young people living with a disability, with prizes obtained from organizations such as the Montreal Canadiens and Air Canada.",
    },
  },
  {
    icone: "groupe",
    titre: { fr: "Implication à HEC Montréal", en: "Involvement at HEC Montréal" },
    texte: {
      fr: "Président de groupe, chargé de visibilité à l’ASGC et ambassadeur MaCarrière.",
      en: "Class President, Visibility Officer at ASGC and MaCarrière ambassador.",
    },
  },
  {
    icone: "coeur",
    titre: { fr: "Bénévolat", en: "Volunteering" },
    texte: {
      fr: "Fondation Marie-Vincent, et distribution alimentaire avec Mission Bon Accueil et Moisson Rive-Sud.",
      en: "Fondation Marie-Vincent, and food distribution with Mission Bon Accueil and Moisson Rive-Sud.",
    },
  },
  {
    icone: "sport",
    titre: { fr: "Sport", en: "Sport" },
    texte: {
      fr: "Triathlon, Hyrox, Spartan Race, et une finale interfacultés de soccer.",
      en: "Triathlon, Hyrox, Spartan Race, and an inter-faculty soccer final.",
    },
  },
];

/** Compétences affichées en pastilles sur l’accueil. */
export const competences: L<string[]> = {
  fr: [
    "Analyse macro (IS-LM)",
    "Allocation stratégique et tactique",
    "DCF",
    "MEDAF",
    "Comparables",
    "Intégration ESG",
    "ACP",
    "MCO robustes",
    "Séries temporelles",
    "VaR et Expected Shortfall",
    "Bootstrap",
    "Python",
    "R",
    "Bloomberg (BMC)",
  ],
  en: [
    "Macro analysis (IS-LM)",
    "Strategic and tactical allocation",
    "DCF",
    "CAPM",
    "Comparables",
    "ESG integration",
    "PCA",
    "Robust OLS",
    "Time series",
    "VaR and Expected Shortfall",
    "Bootstrap",
    "Python",
    "R",
    "Bloomberg (BMC)",
  ],
};
