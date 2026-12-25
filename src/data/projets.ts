import type { L } from "@/lib/i18n";

export type Categorie = "Quantitatif" | "Portefeuille" | "Valorisation" | "Économie appliquée";

export type Projet = {
  slug: string;
  titre: L;
  /** Année affichée dans l'archive (vide si inconnue). */
  annee: string;
  /** Où le projet a été fait (école, compétition, employeur). */
  cadre: L;
  /** Aperçu de la première page du document. */
  vignette?: string;
  /** Cours, compétition ou stage, en une ligne. */
  periode: L;
  categorie: Categorie;
  resultat: L;
  /** Le chiffre qui résume le projet, affiché en grand sur sa carte. */
  chiffre?: { valeur: L; legende: L };
  description: L;
  details: L<string[]>;
  methodes: L<string[]>;
  document?: string;
  /** Coéquipiers ou groupe avec qui le projet a été réalisé. */
  credits?: L<string[]>;
  statut?: "En cours";
};

export const categories: Categorie[] = [
  "Quantitatif",
  "Portefeuille",
  "Valorisation",
  "Économie appliquée",
];

export const projets: Projet[] = [
  {
    slug: "modele-factoriel-devises",
    titre: {
      fr: "Modèle factoriel des devises par analyse en composantes principales",
      en: "Currency factor model using principal component analysis",
    },
    annee: "2026",
    cadre: { fr: "HEC Montréal, M.Sc.", en: "HEC Montréal, M.Sc." },
    vignette: "/vignettes/modele-factoriel-devises.png",
    periode: {
      fr: "M.Sc., Méthodes économétriques en finance (MATH60231), hiver 2026. Travail individuel.",
      en: "M.Sc., Econometric Methods in Finance (MATH60231), winter 2026. Individual work.",
    },
    categorie: "Quantitatif",
    resultat: {
      fr: "3 facteurs expliquent 86,9 % de la variance de 5 devises (2004 à 2023)",
      en: "3 factors explain 86.9% of the variance of 5 currencies (2004 to 2023)",
    },
    chiffre: {
      valeur: { fr: "86,9 %", en: "86.9%" },
      legende: { fr: "de la variance de 5 devises expliquée par 3 facteurs", en: "of the variance of 5 currencies explained by 3 factors" },
    },
    description: {
      fr: "Un modèle de risque de change construit par ACP, cadré comme un mandat pour une société de gestion exposée aux devises : d’où vient le risque, et comment le mesurer.",
      en: "An FX risk model built with PCA, framed as a mandate for an asset manager exposed to currencies: where the risk comes from, and how to measure it.",
    },
    details: {
      fr: [
        "Log-rendements de l’EUR, du JPY, du CAD, du MXN et du BRL, winsorisés à 1 % et 99 %, stationnarité validée par tests ADF.",
        "Trois composantes extraites par décomposition spectrale et interprétées : facteur dollar, liquidité monétaire en USD (cycle financier mondial), facteur émergent et matières premières.",
        "Validation contre le VIX, le taux américain à 3 mois et le WTI. Modèle à 3 facteurs retenu par critère BIC, avec un R² moyen de 79,97 %.",
        "Robustesse : test ARCH-LM et écarts-types corrigés par la méthode HC3 de White.",
      ],
      en: [
        "Log returns of the EUR, JPY, CAD, MXN and BRL, winsorized at 1% and 99%, stationarity checked with ADF tests.",
        "Three components extracted by spectral decomposition and interpreted: dollar factor, USD monetary liquidity (global financial cycle), emerging markets and commodities factor.",
        "Validated against the VIX, the US 3-month rate and WTI. 3-factor model selected by BIC, with an average R² of 79.97%.",
        "Robustness: ARCH-LM test and White’s HC3 corrected standard errors.",
      ],
    },
    methodes: {
      fr: ["ACP", "Facteurs macro", "Devises", "Économétrie"],
      en: ["PCA", "Macro factors", "Currencies", "Econometrics"],
    },
    document: "/documents/modele-factoriel-devises.pdf",
  },
  {
    slug: "cad-usd-determinants",
    titre: {
      fr: "Déterminants macro-financiers du taux de change CAD/USD",
      en: "Macro-financial drivers of the CAD/USD exchange rate",
    },
    annee: "2025",
    cadre: { fr: "HEC Montréal, B.A.A.", en: "HEC Montréal, B.B.A." },
    vignette: "/vignettes/cad-usd-determinants.png",
    periode: {
      fr: "B.A.A., Introduction à l’économétrie (ECON20806), automne 2025. Équipe de 4.",
      en: "B.B.A., Introduction to Econometrics (ECON20806), fall 2025. Team of 4.",
    },
    categorie: "Quantitatif",
    resultat: {
      fr: "R² ajusté de 0,639 sur 179 observations mensuelles (2010 à 2024)",
      en: "Adjusted R² of 0.639 over 179 monthly observations (2010 to 2024)",
    },
    chiffre: {
      valeur: { fr: "0,639", en: "0.639" },
      legende: { fr: "de R² ajusté sur 179 observations mensuelles", en: "adjusted R² over 179 monthly observations" },
    },
    description: {
      fr: "Le Canada est-il vraiment une pétro-devise ? Régression multiple sur données FRED pour isoler l’effet propre du pétrole sur le CAD/USD, une fois le dollar américain et l’appétit pour le risque contrôlés.",
      en: "Is Canada really a petro-currency? A multiple regression on FRED data to isolate the effect of oil on CAD/USD once the US dollar and risk appetite are controlled for.",
    },
    details: {
      fr: [
        "MCO avec erreurs-types robustes HC1. Le Dollar Index domine : une hausse de 1 % du dollar américain va avec une baisse de 0,79 % du CAD (p < 0,001).",
        "Le pétrole reste significatif : une hausse de 10 % va avec une hausse de 0,23 % du CAD (p = 0,026). Le VIX l’est aussi.",
        "Diagnostics : Breusch-Pagan et White, Ramsey RESET, VIF (tous sous 4). L’extension non linéaire n’apporte rien de significatif.",
        "Mon rôle : j’ai conçu la stratégie de tests, mené la rédaction et repris le code après le départ d’un coéquipier.",
      ],
      en: [
        "OLS with HC1 robust standard errors. The Dollar Index dominates: a 1% rise in the US dollar goes with a 0.79% drop in CAD (p < 0.001).",
        "Oil stays significant: a 10% rise goes with a 0.23% rise in CAD (p = 0.026). So does the VIX.",
        "Diagnostics: Breusch-Pagan and White, Ramsey RESET, VIF (all below 4). The non-linear extension adds nothing significant.",
        "My role: I designed the testing strategy, led the writing and took over the code after a teammate withdrew.",
      ],
    },
    methodes: {
      fr: ["MCO robustes", "Devises", "Pétro-devise", "Python"],
      en: ["Robust OLS", "Currencies", "Petro-currency", "Python"],
    },
    document: "/documents/cad-usd-determinants.pdf",
    credits: {
      fr: ["Louis-Thomas", "Alexis", "William"],
      en: ["Louis-Thomas", "Alexis", "William"],
    },
  },
  {
    slug: "defi-bnc",
    titre: {
      fr: "Défi de gestion d’actifs BNC : marchés émergents et gouvernance",
      en: "NBC asset management challenge: emerging markets and governance",
    },
    annee: "2025",
    cadre: { fr: "Banque Nationale", en: "National Bank" },
    periode: {
      fr: "Compétition inter-cohortes, cohorte financière de la Banque Nationale, 2025.",
      en: "Inter-cohort competition, National Bank finance cohort, 2025.",
    },
    categorie: "Portefeuille",
    resultat: {
      fr: "Alpha de 3 % sur la poche actions internationales et placements alternatifs (résultat d’équipe)",
      en: "3% alpha on the international equities and alternatives sleeve (team result)",
    },
    chiffre: {
      valeur: { fr: "+3 %", en: "+3%" },
      legende: { fr: "d’alpha en équipe sur la poche internationale et alternative", en: "team alpha on the international and alternatives sleeve" },
    },
    description: {
      fr: "Gestion en équipe d’un portefeuille multi-actifs simulé, avec une gouvernance du risque explicite. J’étais responsable de l’allocation aux marchés émergents et de la gouvernance de l’équipe.",
      en: "Team management of a simulated multi-asset portfolio with explicit risk governance. I was responsible for the emerging markets allocation and the team’s governance.",
    },
    details: {
      fr: [
        "Allocation aux marchés émergents : pondération par pays et par région.",
        "Animation d’une réunion macro chaque lundi : mise à jour de la thèse et ajustement des décisions d’allocation.",
        "Résultat d’équipe : alpha de 3 %, couverture delta-gamma sur la poche alternative, suivi de la VaR et du tracking error.",
      ],
      en: [
        "Emerging markets allocation: country and regional weights.",
        "Ran a macro meeting every Monday: thesis updates and allocation adjustments.",
        "Team result: 3% alpha, delta-gamma hedging on the alternatives sleeve, VaR and tracking error monitoring.",
      ],
    },
    methodes: {
      fr: ["Allocation d’actifs", "Marchés émergents", "Gouvernance", "Macro"],
      en: ["Asset allocation", "Emerging markets", "Governance", "Macro"],
    },
    credits: {
      fr: ["la cohorte de stagiaires FBNGP 2025"],
      en: ["the 2025 NBFWM intern cohort"],
    },
  },
  {
    slug: "gamestop-robinhood",
    titre: {
      fr: "Performance et risque du trading de détail (GameStop et Robinhood)",
      en: "Performance and risk of retail trading (GameStop and Robinhood)",
    },
    annee: "2026",
    cadre: { fr: "HEC Montréal, M.Sc.", en: "HEC Montréal, M.Sc." },
    vignette: "/vignettes/gamestop-robinhood.png",
    periode: {
      fr: "M.Sc., Méthodes économétriques en finance (MATH60231), hiver 2026. Travail individuel.",
      en: "M.Sc., Econometric Methods in Finance (MATH60231), winter 2026. Individual work.",
    },
    categorie: "Quantitatif",
    resultat: {
      fr: "32,18 % par an contre 21,86 % pour le S&P 500, mais une VaR à 1 % de -8,21 % contre -5,22 %",
      en: "32.18% a year against 21.86% for the S&P 500, but a 1% VaR of -8.21% against -5.22%",
    },
    chiffre: {
      valeur: { fr: "32,18 %", en: "32.18%" },
      legende: { fr: "par an, mais une VaR à 1 % de -8,21 %", en: "a year, but a 1% VaR of -8.21%" },
    },
    description: {
      fr: "Un portefeuille synthétique qui réplique le comportement collectif des utilisateurs de Robinhood, comparé au S&P 500 en rendement et en risque de queue, puis un test : le short squeeze de GameStop était-il prévisible ?",
      en: "A synthetic portfolio replicating the collective behaviour of Robinhood users, compared with the S&P 500 on returns and tail risk, then a test: was the GameStop short squeeze predictable?",
    },
    details: {
      fr: [
        "Portefeuille pondéré par le nombre de comptes détenteurs (données Robintrack), titres sous 1 $ exclus.",
        "Ratio de Sharpe de 0,89 contre 0,75, validé par bootstrap (5 000 itérations). VaR et Expected Shortfall à 5 % et 1 %.",
        "Modèle AR(4) retenu par AIC : il prévoyait +1,25 % par jour, la réalité a été +59,4 % par jour du 25 au 28 janvier 2021.",
        "Lecture : la surperformance brute ressemble davantage à une prime de risque qu’à de l’alpha.",
      ],
      en: [
        "Portfolio weighted by the number of holding accounts (Robintrack data), stocks under $1 excluded.",
        "Sharpe ratio of 0.89 against 0.75, validated by bootstrap (5,000 iterations). VaR and Expected Shortfall at 5% and 1%.",
        "AR(4) model selected by AIC: it forecast +1.25% a day, the actual move was +59.4% a day from January 25 to 28, 2021.",
        "Takeaway: the raw outperformance looks more like a risk premium than alpha.",
      ],
    },
    methodes: {
      fr: ["VaR", "Bootstrap", "Risque de queue", "Python"],
      en: ["VaR", "Bootstrap", "Tail risk", "Python"],
    },
    document: "/documents/gamestop-robinhood.pdf",
  },
  {
    slug: "blackberry-dcf",
    titre: {
      fr: "Évaluation de BlackBerry : recommandation de vente",
      en: "BlackBerry valuation: sell recommendation",
    },
    annee: "2024",
    cadre: { fr: "HEC Montréal, B.A.A.", en: "HEC Montréal, B.B.A." },
    vignette: "/vignettes/blackberry-dcf.png",
    periode: {
      fr: "B.A.A., cours Placements (FINA 20201), automne 2024. Équipe de 4. Données de marché au 29 novembre 2024.",
      en: "B.B.A., Investments course (FINA 20201), fall 2024. Team of 4. Market data as of November 29, 2024.",
    },
    categorie: "Valorisation",
    resultat: {
      fr: "Valeur intrinsèque de 1,00 $ contre 3,68 $ au marché",
      en: "Intrinsic value of $1.00 against $3.68 in the market",
    },
    chiffre: {
      valeur: { fr: "1,00 $", en: "$1.00" },
      legende: { fr: "de valeur intrinsèque, contre 3,68 $ au marché", en: "intrinsic value, against $3.68 in the market" },
    },
    description: {
      fr: "Évaluation de l’action par actualisation des flux disponibles aux actionnaires, sur un modèle de croissance en 3 phases, après une analyse du secteur (cybersécurité, IoT) et de l’entreprise.",
      en: "Equity valuation by discounting free cash flow to equity, on a 3-phase growth model, after an analysis of the sector (cybersecurity, IoT) and the company.",
    },
    details: {
      fr: [
        "Modèle en 3 phases : forte croissance (2025 à 2029), transition (2030 à 2032), maturité dès 2033.",
        "Rendement exigé de 11,74 % par le MEDAF (bêta de 1,20 contre le S&P/TSX).",
        "Sensibilité : la valeur réagit bien plus au taux de croissance qu’au taux d’actualisation.",
        "Recommandation de vente défendue devant un comité d’experts.",
      ],
      en: [
        "3-phase model: high growth (2025 to 2029), transition (2030 to 2032), maturity from 2033.",
        "Required return of 11.74% from the CAPM (beta of 1.20 against the S&P/TSX).",
        "Sensitivity: the value reacts far more to the growth rate than to the discount rate.",
        "Sell recommendation defended before an expert panel.",
      ],
    },
    methodes: {
      fr: ["DCF", "MEDAF", "Analyse de sensibilité"],
      en: ["DCF", "CAPM", "Sensitivity analysis"],
    },
    document: "/documents/blackberry-dcf.pdf",
  },
  {
    slug: "dollarama-esg",
    titre: {
      fr: "Dollarama : thèse d’achat avec intégration ESG",
      en: "Dollarama: buy thesis with ESG integration",
    },
    annee: "2026",
    cadre: { fr: "Club IRQ et Finance Montréal", en: "Club IRQ and Finance Montréal" },
    vignette: "/vignettes/dollarama-esg.png",
    periode: {
      fr: "Compétition de stock pitch, Club IRQ et Finance Montréal, février 2026.",
      en: "Stock pitch competition, Club IRQ and Finance Montréal, February 2026.",
    },
    categorie: "Valorisation",
    resultat: {
      fr: "2e place. Cible de 210,19 $ contre 188,42 $ au marché",
      en: "2nd place. Target of $210.19 against $188.42 in the market",
    },
    chiffre: {
      valeur: { fr: "2e place", en: "2nd place" },
      legende: { fr: "cible de 210,19 $ contre 188,42 $ au marché", en: "target of $210.19 against $188.42 in the market" },
    },
    description: {
      fr: "Une thèse d’achat qui tient sur deux piliers : l’expansion de Dollarcity en Amérique latine et une performance ESG solide face aux concurrents. Défendue devant un jury de professionnels.",
      en: "A buy thesis resting on two pillars: Dollarcity’s expansion in Latin America and solid ESG performance against peers. Defended before a jury of professionals.",
    },
    details: {
      fr: [
        "Modèle d’affaires : stratégie multi-prix, importation directe, plus de 1 700 magasins.",
        "ESG sur les trois piliers : intensité carbone de 14,4 tCO2e par M$ contre 22,5 pour Dollar Tree, 73 % d’administrateurs indépendants.",
        "Dollarcity (participation de 50,1 %) vise 850 magasins d’ici 2029.",
        "Évaluation par DCF et recommandation d’achat.",
      ],
      en: [
        "Business model: multi-price strategy, direct sourcing, more than 1,700 stores.",
        "ESG across all three pillars: carbon intensity of 14.4 tCO2e per $M against 22.5 for Dollar Tree, 73% independent directors.",
        "Dollarcity (50.1% stake) targets 850 stores by 2029.",
        "DCF valuation and buy recommendation.",
      ],
    },
    methodes: {
      fr: ["DCF", "ESG", "Recherche actions"],
      en: ["DCF", "ESG", "Equity research"],
    },
    document: "/documents/dollarama-esg.pdf",
  },
  {
    slug: "fiscalite-inegalites",
    titre: {
      fr: "Hausses d’impôt et inégalités au Québec, en Ontario et en Alberta",
      en: "Tax increases and inequality in Quebec, Ontario and Alberta",
    },
    annee: "",
    cadre: { fr: "HEC Montréal, B.A.A.", en: "HEC Montréal, B.B.A." },
    periode: {
      fr: "B.A.A., Politique de finance publique (PFP 20815).",
      en: "B.B.A., Public Finance Policy (PFP 20815).",
    },
    categorie: "Économie appliquée",
    resultat: {
      fr: "En Alberta, la part du revenu du top 0,1 % passe de 9,4 % à 4,0 % entre 2015 et 2020",
      en: "In Alberta, the top 0.1% income share falls from 9.4% to 4.0% between 2015 and 2020",
    },
    chiffre: {
      valeur: { fr: "9,4 → 4,0 %", en: "9.4 → 4.0%" },
      legende: { fr: "part du revenu du top 0,1 % en Alberta, de 2015 à 2020", en: "top 0.1% income share in Alberta, 2015 to 2020" },
    },
    description: {
      fr: "Les hausses des taux d’imposition sur les hauts revenus ont-elles réduit les inégalités entre 2010 et 2020 ? Comparaison de trois provinces, des barèmes marginaux jusqu’aux parts de revenu des plus riches.",
      en: "Did higher tax rates on top incomes reduce inequality between 2010 and 2020? A comparison of three provinces, from marginal tax schedules to the income shares of the richest.",
    },
    details: {
      fr: [
        "Barèmes marginaux combinés fédéral et provincial en 2010, 2015, 2016 et 2020, dont la réforme fédérale de 2016.",
        "Parts du revenu avant et après impôt des top 0,1 %, 1 %, 5 % et 10 % (données HIDB), et courbes de concentration de l’impôt.",
        "L’Alberta est la seule à avoir changé de structure, en quittant le taux unique en 2015.",
        "Prudence sur la causalité : le choc pétrolier de la même période explique aussi une partie de la baisse.",
      ],
      en: [
        "Combined federal and provincial marginal tax schedules in 2010, 2015, 2016 and 2020, including the 2016 federal reform.",
        "Pre- and after-tax income shares of the top 0.1%, 1%, 5% and 10% (HIDB data), and tax concentration curves.",
        "Alberta is the only province that changed structure, leaving its flat tax in 2015.",
        "Caution on causality: the oil shock of the same period also explains part of the decline.",
      ],
    },
    methodes: {
      fr: ["Fiscalité", "Inégalités", "Politique publique"],
      en: ["Taxation", "Inequality", "Public policy"],
    },
  },
  {
    slug: "frais-scolarite",
    titre: {
      fr: "Frais de scolarité et rendement de l’éducation au Québec",
      en: "Tuition fees and the return to education in Quebec",
    },
    annee: "",
    cadre: { fr: "HEC Montréal, B.A.A.", en: "HEC Montréal, B.B.A." },
    periode: {
      fr: "B.A.A., Politique de finance publique (PFP 20815).",
      en: "B.B.A., Public Finance Policy (PFP 20815).",
    },
    categorie: "Économie appliquée",
    resultat: {
      fr: "Rendement privé de 9,6 % par an pour un baccalauréat",
      en: "Private return of 9.6% a year for a bachelor’s degree",
    },
    chiffre: {
      valeur: { fr: "9,6 %", en: "9.6%" },
      legende: { fr: "de rendement privé par an pour un baccalauréat", en: "private return a year for a bachelor’s degree" },
    },
    description: {
      fr: "Un modèle de capital humain appliqué au financement des universités québécoises : ce que rapporte un diplôme, et quelle part des coûts les étudiants devraient payer.",
      en: "A human capital model applied to the funding of Quebec universities: what a degree pays, and what share of the cost students should bear.",
    },
    details: {
      fr: [
        "Coût de fonctionnement par étudiant d’environ 11 950 $ en 2022-2023, en dollars constants.",
        "Part des frais payée par les étudiants autour de 47,6 %, en hausse depuis 2018-2019.",
        "Revenus de carrière actualisés (cégep contre baccalauréat) pour dériver le rendement privé, puis calibration du modèle.",
        "Le baccalauréat complet ressort comme le niveau d’éducation socialement optimal.",
      ],
      en: [
        "Operating cost per student of about $11,950 in 2022-2023, in constant dollars.",
        "Share of costs paid by students around 47.6%, up since 2018-2019.",
        "Discounted career earnings (CEGEP against bachelor’s) to derive the private return, then model calibration.",
        "A full bachelor’s degree comes out as the socially optimal level of education.",
      ],
    },
    methodes: {
      fr: ["Capital humain", "Calibration", "Politique publique"],
      en: ["Human capital", "Calibration", "Public policy"],
    },
  },

  // En cours
  {
    slug: "marches-predictifs-macro",
    titre: {
      fr: "Marchés prédictifs comme outil de couverture macro",
      en: "Prediction markets as a macro hedging tool",
    },
    annee: "2026",
    cadre: { fr: "HEC Montréal, M.Sc.", en: "HEC Montréal, M.Sc." },
    periode: {
      fr: "Projet supervisé de M.Sc. avec le prof. Anthony Sanford, commencé en décembre 2026.",
      en: "M.Sc. supervised project with Prof. Anthony Sanford, started in December 2026.",
    },
    categorie: "Quantitatif",
    statut: "En cours",
    resultat: {
      fr: "Polymarket et Kalshi face à l’or, au pétrole et aux taux",
      en: "Polymarket and Kalshi against gold, oil and rates",
    },
    description: {
      fr: "Les probabilités affichées par les marchés prédictifs peuvent-elles servir de signal, voire de couverture, pour des positions sur l’or, le pétrole et les taux ? Volet empirique, à partir de données.",
      en: "Can the probabilities shown by prediction markets serve as a signal, or even a hedge, for positions in gold, oil and rates? An empirical, data-driven project.",
    },
    details: {
      fr: [
        "Revue de la littérature sur les marchés prédictifs comme source d’information macro.",
        "Limite à mesurer : l’historique court et l’instabilité des contrats compliquent un test rigoureux, ce qui peut cantonner ces marchés à un rôle d’information plutôt que de couverture directe.",
      ],
      en: [
        "Literature review on prediction markets as a source of macro information.",
        "A limit to measure: short history and unstable contracts make rigorous testing hard, which may confine these markets to an information role rather than direct hedging.",
      ],
    },
    methodes: {
      fr: ["Marchés prédictifs", "Macro", "Actifs tangibles"],
      en: ["Prediction markets", "Macro", "Tangible assets"],
    },
  },
  {
    slug: "cfa-research-challenge",
    titre: {
      fr: "CFA Institute Research Challenge",
      en: "CFA Institute Research Challenge",
    },
    annee: "2026",
    cadre: { fr: "CFA Institute", en: "CFA Institute" },
    periode: {
      fr: "Équipe représentant HEC Montréal, édition 2026-2027.",
      en: "Team representing HEC Montréal, 2026-2027 edition.",
    },
    categorie: "Valorisation",
    statut: "En cours",
    resultat: {
      fr: "Finale locale le 24 février 2027",
      en: "Local final on February 24, 2027",
    },
    description: {
      fr: "Sélectionné pour représenter HEC Montréal. En équipe, nous produisons un rapport de recherche actions sur une société canadienne cotée, puis nous le défendons devant un jury de professionnels.",
      en: "Selected to represent HEC Montréal. As a team, we produce an equity research report on a listed Canadian company, then defend it before a jury of professionals.",
    },
    details: {
      fr: [
        "Journée des analystes le 19 novembre 2026.",
        "Rapport écrit, puis présentation devant le jury à la finale locale.",
      ],
      en: [
        "Analyst Day on November 19, 2026.",
        "Written report, then a presentation to the jury at the local final.",
      ],
    },
    methodes: {
      fr: ["Recherche actions", "Évaluation", "Travail d’équipe"],
      en: ["Equity research", "Valuation", "Teamwork"],
    },
  },
];
