import type { L } from "@/lib/i18n";

const l = (fr: string, en: string): L => ({ fr, en });

export const ui = {
  site: {
    role: l("Économie appliquée et finance", "Applied economics and finance"),
    pitch: l(
      "Je bâtis et je défends des thèses d’investissement macro, sur les taux, les devises et les actifs tangibles.",
      "I build and defend macro investment theses on rates, currencies and tangible assets.",
    ),
    skip: l("Aller au contenu", "Skip to content"),
  },
  nav: {
    apropos: l("À propos", "About"),
    experience: l("Expérience", "Experience"),
    formation: l("Formation", "Education"),
    projets: l("Projets", "Projects"),
    revue: l("Revue macro", "Macro notes"),
    label: l("Sections de la page", "Page sections"),
    switchTo: l("Switch to English", "Passer en français"),
    other: l("English", "Français"),
    back: l("Hamza Benmessaoud", "Hamza Benmessaoud"),
  },
  social: {
    linkedin: l("LinkedIn (nouvel onglet)", "LinkedIn (opens in a new tab)"),
    email: l("Courriel", "Email"),
    phone: l("Téléphone", "Phone"),
  },
  status: {
    past: l("Terminé", "Completed"),
    current: l("En cours", "Ongoing"),
    upcoming: l("À venir", "Upcoming"),
  },
  cv: l("Voir le CV complet", "View full résumé"),
  cvHint: l("PDF, nouvel onglet", "PDF, opens in a new tab"),
  allProjects: l("Voir tous les projets", "View all projects"),
  allNotes: l("Voir toutes les notes", "View all notes"),
  pdf: l("PDF", "PDF"),
  newTab: l("(nouvel onglet)", "(opens in a new tab)"),
  minutes: l("min de lecture", "min read"),
  frenchOnly: l("", "In French"),
  archive: {
    title: l("Tous les projets", "All projects"),
    intro: l(
      "Travaux de cours, compétitions et projets en cours. Cliquez sur un projet pour le détail.",
      "Coursework, competitions and work in progress. Click a project for the details.",
    ),
    year: l("Année", "Year"),
    project: l("Projet", "Project"),
    madeAt: l("Cadre", "Made at"),
    methods: l("Méthodes", "Methods"),
    link: l("Document", "Document"),
    madeWith: l("Réalisé avec", "Made with"),
  },
  revue: {
    title: l("Revue macro", "Macro notes"),
    intro: l(
      "Des notes d’analyse macroéconomique, une idée à la fois : ce qui a bougé, pourquoi ça compte, ce que je surveille ensuite. Chaque note existe aussi en PDF.",
      "Macroeconomic notes, one idea at a time: what moved, why it matters, what I’m watching next. Each note is also available as a PDF. The notes are written in French.",
    ),
    read: l("Lire la note", "Read the note"),
    download: l("Télécharger le PDF", "Download the PDF"),
    previous: l("Note précédente", "Previous note"),
    next: l("Note suivante", "Next note"),
    others: l("Autres notes", "Other notes"),
    all: l("Toutes les notes", "All notes"),
  },
  footer: {
    before: l("Mise en page inspirée du site de ", "Layout inspired by the website of "),
    after: l(
      ". Construit avec Next.js et Tailwind CSS, déployé avec Vercel. Le texte est composé en Inter.",
      ". Built with Next.js and Tailwind CSS, deployed with Vercel. All text is set in the Inter typeface.",
    ),
    updated: l("Mis à jour le", "Updated on"),
  },
} as const;
