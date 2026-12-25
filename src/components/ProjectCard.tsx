"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Projet } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

/**
 * Carte de projet au format du modèle Magic UI. À la place de la capture
 * d’écran, le haut de la carte montre le chiffre qui résume le projet.
 */
export default function ProjectCard({ p }: { p: Projet }) {
  const t = useT();
  const enCours = p.statut === "En cours";

  return (
    <Link
      href={`/projets/${p.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-200 hover:ring-2 hover:ring-muted"
    >
      <div className="relative flex h-40 shrink-0 flex-col justify-end bg-muted px-6 pb-5">
        <span className="absolute left-4 top-4 rounded-md border bg-background px-2 py-0.5 text-[11px] font-medium">
          {t(ui.cat[p.categorie])}
        </span>
        {enCours ? (
          <span className="absolute right-4 top-4 rounded-md bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">
            {t(ui.status.current)}
          </span>
        ) : null}
        {p.chiffre ? (
          <>
            <p className="text-4xl font-semibold tracking-tighter tabular-nums">{t(p.chiffre.valeur)}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{t(p.chiffre.legende)}</p>
          </>
        ) : (
          <p className="text-lg font-semibold leading-snug tracking-tight">{t(p.resultat)}</p>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold leading-snug">{t(p.titre)}</h3>
            <p className="text-xs text-muted-foreground">
              {t(p.cadre)}
              {p.annee ? `, ${p.annee}` : ""}
            </p>
          </div>
          <ArrowUpRight
            className="h-4 w-4 flex-none text-muted-foreground transition-colors group-hover:text-foreground"
            aria-hidden
          />
        </div>
        <div className="mt-auto flex flex-wrap gap-1">
          {t(p.methodes).map((m) => (
            <span key={m} className="tag">
              {m}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
