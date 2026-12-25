import type { L } from "@/lib/i18n";

const l = (fr: string, en: string): L => ({ fr, en });

export const ui = {
  nav: {
    parcours: l("Mon parcours", "My path"),
    parcoursShort: l("Parcours", "Path"),
    projets: l("Projets", "Projects"),
    revue: l("Revue macro", "Macro notes"),
    revueShort: l("Revue", "Notes"),
    contact: l("Contact", "Contact"),
    tagline: l("Économie appliquée et finance", "Applied economics and finance"),
    switchTo: l("Switch to English", "Passer en français"),
    other: l("EN", "FR"),
  },
  hero: {
    title: l(
      "Mon répertoire de projets et d’accomplissements.",
      "My repository of projects and accomplishments.",
    ),
    lead: l(
      "Candidat à la M.Sc. en finance de marché à HEC Montréal, formé en finance et en économie appliquée. Je suis analyste économique au Fonds BNI-HEC Montréal, où je couvre la zone américaine pour un portefeuille multi-actifs réel. Ici, je range les projets dont je suis fier et mes notes sur les marchés.",
      "M.Sc. candidate in Market Finance at HEC Montréal, trained in finance and applied economics. I’m an economic analyst at the Fonds BNI-HEC Montréal, where I cover the United States for a real multi-asset portfolio. This is where I keep the projects I’m proud of and my notes on the markets.",
    ),
    ctaProjects: l("Voir les projets", "See the projects"),
  },
  now: {
    title: l("En ce moment", "Right now"),
  },
  status: {
    past: l("Terminé", "Completed"),
    current: l("En cours", "Ongoing"),
    upcoming: l("À venir", "Upcoming"),
  },
  home: {
    projectsTitle: l("Projets", "Projects"),
    projectsIntro: l(
      "Une sélection. Chaque projet s’ouvre sur le détail et, quand il existe, sur le document complet.",
      "A selection. Each project opens onto the details and, when there is one, the full document.",
    ),
    allProjects: l("Tous les projets", "All projects"),
    colProject: l("Projet", "Project"),
    colResult: l("Résultat clé", "Key result"),
    colContext: l("Cadre", "Context"),
    revueTitle: l("Revue macro", "Macro notes"),
    allNotes: l("Toutes les notes", "All notes"),
    readNote: l("Lire la note", "Read the note"),
    frenchOnly: l("", "Written in French."),
  },
  cat: {
    Quantitatif: l("Quantitatif", "Quantitative"),
    Portefeuille: l("Portefeuille", "Portfolio"),
    Valorisation: l("Valorisation", "Valuation"),
    "Économie appliquée": l("Économie appliquée", "Applied economics"),
  },
  projets: {
    title: l(
      "Ce que j’ai construit, en classe et en dehors",
      "What I’ve built, in class and beyond",
    ),
    intro: l(
      "Travaux de cours, compétitions et projets personnels. Ouvrez une ligne pour le détail et, quand il existe, le document complet.",
      "Coursework, competitions and personal projects. Open a row for the details and, when there is one, the full document.",
    ),
    filterLabel: l("Filtrer par type", "Filter by type"),
    all: l("Tous", "All"),
    ongoingTitle: l("En cours", "In progress"),
    ongoingIntro: l(
      "Ce sur quoi je travaille en ce moment.",
      "What I’m working on right now.",
    ),
    madeWith: l("Réalisé avec", "Made with"),
    methods: l("Méthodes", "Methods"),
    readDoc: l("Lire le document", "Read the document"),
    download: l("Télécharger le PDF", "Download the PDF"),
    noResult: l("Aucun projet de ce type pour l’instant.", "No project of this type yet."),
  },
  revue: {
    title: l("Ce qui a bougé, et pourquoi ça compte", "What moved, and why it matters"),
    intro: l(
      "Des notes d’analyse macroéconomique, une idée à la fois : ce qui a bougé, pourquoi ça compte, ce que je surveille ensuite. Chaque note existe aussi en PDF.",
      "Macroeconomic notes, one idea at a time: what moved, why it matters, what I’m watching next. Each note is also available as a PDF. The notes are written in French.",
    ),
    read: l("Lire la note", "Read the note"),
    back: l("Toutes les notes", "All notes"),
    search: l("Chercher une note", "Search notes"),
    latest: l("Dernière note", "Latest note"),
    archive: l("Notes précédentes", "Earlier notes"),
    noResult: l("Aucune note ne correspond à cette recherche.", "No note matches this search."),
    download: l("Télécharger le PDF", "Download the PDF"),
    pdfNote: l("La note en version PDF", "This note as a PDF"),
    pdfHint: l(
      "Mise en page pour l’impression et le partage.",
      "Laid out for printing and sharing.",
    ),
    minutes: l("min de lecture", "min read"),
    next: l("Note suivante", "Next note"),
    previous: l("Note précédente", "Previous note"),
    others: l("Autres notes", "Other notes"),
  },
  contact: {
    title: l("Parlons-en", "Let’s talk"),
    intro: l(
      "Je suis toujours en apprentissage et j’aime échanger avec des gens aux parcours différents, que ce soit en marchés des capitaux, en gestion de portefeuille, en finance d’entreprise ou ailleurs. N’hésitez pas à m’écrire : un coffee chat est toujours bienvenu.",
      "I’m always learning, and I enjoy talking with people from different paths, whether in capital markets, portfolio management, corporate finance or elsewhere. Feel free to write to me: a coffee chat is always welcome.",
    ),
    email: l("Courriel", "Email"),
    phone: l("Téléphone", "Phone"),
    linkedin: l("LinkedIn", "LinkedIn"),
    copy: l("Copier l’adresse", "Copy address"),
    copied: l("Adresse copiée", "Address copied"),
    location: l("Montréal, Québec", "Montréal, Quebec"),
  },
  parcours: {
    title: l("Mon parcours", "My path"),
    intro: l(
      "Formé en finance et en économie appliquée à HEC Montréal, je poursuis une M.Sc. en finance de marché. Ce qui m’intéresse le plus : bâtir une thèse sur les actifs tangibles, comme les matières premières, l’énergie, les infrastructures et les taux, dans un cadre macro global, puis la défendre.",
      "Trained in finance and applied economics at HEC Montréal, I’m now completing an M.Sc. in Market Finance. What interests me most is building a thesis on tangible assets, such as commodities, energy, infrastructure and rates, within a global macro framework, and then defending it.",
    ),
    cv: l("Mon CV", "My résumé"),
    chartTitle: l("Formation, expériences et projets", "Education, experience and projects"),
    chartHint: l(
      "Chaque ligne s’ouvre sur le détail.",
      "Each row opens onto the details.",
    ),
    today: l("Aujourd’hui", "Today"),
    groups: {
      formation: l("Formation", "Education"),
      experience: l("Expérience", "Experience"),
      projets: l("Projets et compétitions", "Projects and competitions"),
    },
    seeProject: l("Voir la fiche du projet", "See the project page"),
    skillsTitle: l("Compétences", "Skills"),
    languagesTitle: l("Langues", "Languages"),
    languages: l(
      "Français et arabe, langues maternelles. Anglais, niveau expert. Espagnol, niveau académique.",
      "French and Arabic, native. English, expert level. Spanish, academic level.",
    ),
    engagementTitle: l("En dehors des cours", "Outside the classroom"),
  },
  footer: {
    updated: l("Mis à jour le", "Updated on"),
  },
  pdf: {
    close: l("Fermer", "Close"),
    download: l("Télécharger", "Download"),
    newTab: l("Ouvrir dans un onglet", "Open in a new tab"),
    print: l("Imprimer", "Print"),
    share: l("Copier le lien", "Copy link"),
    copied: l("Lien copié", "Link copied"),
    notShown: l("Le PDF ne s’affiche pas ?", "PDF not showing?"),
  },
} as const;
