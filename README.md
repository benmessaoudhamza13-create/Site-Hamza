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
| Le bloc « En ce moment » de l’accueil (dates de début et de fin) | `src/app/HomeView.tsx` |
| La page À propos (formation, expériences, compétences, à côté) | `src/app/apropos/page.tsx` |
| Les projets (accueil et page Projets) | `src/data/projets.ts` |
| Les textes de l’interface, en français et en anglais | `src/i18n/ui.ts` |
| Une note de la revue macro | un fichier `.md` dans `content/revue/` |
| Le CV (page /cv et PDF) | `src/data/cv.ts`, puis `npm run cv:pdf` |
| Les PDF (projets, notes) | `public/documents/` et `public/revue/` |

### Les statuts datés

Les éléments de « En ce moment » (accueil) et de « Où j’en suis » (À propos) ont une
date de début et de fin au format `AAAA-MM` ou `AAAA-MM-JJ`. Le statut (à venir,
en cours, terminé) se calcule seul dans le navigateur (`src/lib/dates.ts`) : pas
besoin de republier le site quand un stage commence ou finit.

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

Copier une entrée de `src/data/projets.ts` : chaque projet a sa propre page
`/projets/<slug>`, générée automatiquement. Pour un PDF, déposer le fichier dans
`public/documents/` et indiquer `document: "/documents/nom.pdf"`. Pour créditer
des coéquipiers : `credits: { fr: [...], en: [...] }`. Pour un projet en cours :
`statut: "En cours"`. Pour une vignette, déposer une image 16:10 dans
`public/vignettes/` et indiquer `vignette: "/vignettes/nom.png"`.

### Le CV

La page `/cv` est la version principale. Les PDF (`public/documents/Hamza_Benmessaoud_CV.pdf`
et `_EN.pdf`) sont générés à partir d’elle : après une modification de `src/data/cv.ts`,
lancer le site (`npm run build && npm start`) puis `npm run cv:pdf` dans un autre terminal.
La mise en page imprimée tient sur une page.

## Design

Mise en page adaptée du thème Hugo [Yourfolio](https://github.com/serg/yourfolio)
(licence MIT) : bandeau gris `#F1F1F1`, texte `#2F2F2F`, gris `#6B6B6B`, accent
bleu `#224AFA`, celui du thème (une ligne dans `src/app/globals.css` pour le changer).
Open Sans auto-hébergée dans `src/fonts`. Chaque page est une suite de rangées
« libellé à gauche, texte à droite » (`Row` dans `src/components/blocks.tsx`).
La skyline de Montréal au trait est dans `src/components/Skyline.tsx`.

## Mesure d’audience

Vercel Analytics est installé dans le code. Pour l’activer : tableau de bord Vercel,
projet `site-hamza`, onglet Analytics, puis « Enable » (gratuit sur le plan Hobby,
50 000 événements par mois, un mois d’historique).

Pour savoir si une entreprise a ouvert le site, donner un lien de suivi :
`site-hamza.vercel.app/r/psp` (ou `/r/cdpq`, `/r/tcc`…, n’importe quel mot). Le lien
affiche l’accueil normalement et apparaît à part dans Analytics, onglet Pages.
Ces adresses ne sont pas indexées par Google.
