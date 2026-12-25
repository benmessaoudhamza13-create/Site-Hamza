import type { Metadata } from "next";
import { getAllNotesMeta } from "@/lib/revue";
import HomeView from "../../HomeView";

/*
 * Liens de suivi : /r/psp, /r/cdpq, etc. affichent l’accueil tel quel.
 * Chaque adresse apparaît séparément dans Vercel Analytics (onglet Pages),
 * ce qui permet de savoir si un lien mis dans une lettre a été ouvert.
 * Pas d’indexation : l’adresse de référence reste l’accueil.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export function generateStaticParams() {
  return [];
}

export default function SuiviPage() {
  return <HomeView notes={getAllNotesMeta()} />;
}
