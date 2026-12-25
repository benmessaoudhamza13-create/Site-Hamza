# Site de Hamza Benmessaoud

Next.js (App Router) et Tailwind CSS v4, déployé sur Vercel à chaque `git push` sur `main`.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Où modifier le contenu

| Pour changer… | Fichier |
| --- | --- |
| Le parcours (graphique de « Mon parcours » et bloc « En ce moment » de l’accueil) | `src/data/parcours.ts` |
| Les projets (accueil et page Projets) | `src/data/projets.ts` |
| Les textes de l’interface, en français et en anglais | `src/i18n/ui.ts` |
| Les compétences et l’engagement | `src/app/apropos/page.tsx` (en haut du fichier) |
| Une note de la revue macro | un fichier `.md` dans `content/revue/` |
| Les PDF (CV, projets, notes) | `public/documents/` et `public/revue/` |

### Le parcours

Chaque étape a une date de début et de fin au format `AAAA-MM` ou `AAAA-MM-JJ`.
`end: null` veut dire « toujours en cours ». Le statut (terminé, en cours, à venir)
et la ligne « aujourd’hui » se calculent seuls dans le navigateur : pas besoin de
republier le site quand un stage commence ou finit.

Pour qu’une étape apparaisse dans « En ce moment » sur l’accueil, ajouter
`maintenant: 1` (le chiffre donne l’ordre). Elle disparaît d’elle-même une fois terminée.

### Ajouter une note de revue macro

Créer `content/revue/AAAA-MM-JJ-mot-cle.md` avec cet en-tête :

```md
---
titre: "Titre de la note"
sous_titre: "Une phrase qui précise l’angle"
date: 2027-01-15
slug: "mot-cle"
categorie: "Macro"
pdf: "/revue/nom-du-fichier.pdf"
resume: "Deux phrases qui donnent envie de lire."
---
```

La première image du texte sert d’aperçu sur l’accueil.

### Ajouter un projet

Copier une entrée de `src/data/projets.ts`. Pour un PDF, déposer le fichier dans
`public/documents/` et indiquer `document: "/documents/nom.pdf"`. Pour créditer
des coéquipiers : `credits: { fr: [...], en: [...] }`. Pour un projet en cours :
`statut: "En cours"`.

## Design

Papier `#F6F5F0`, encre `#17211C`, vert forêt `#1F4D3F`, ocre pour « aujourd’hui ».
Source Serif 4 pour les titres et la lecture, Libre Franklin pour l’interface et
les chiffres (polices auto-hébergées dans `src/fonts`). Les projets et les notes
sont présentés en index, comme dans une publication de recherche.

## Mesure d’audience

Vercel Analytics est installé. Pour voir les visites : tableau de bord Vercel,
projet `site-hamza`, onglet Analytics, puis « Enable ».
