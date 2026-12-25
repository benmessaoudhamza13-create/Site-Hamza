"use client";

import Link from "next/link";
import type { Projet } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

/** Carte de projet : catégorie, chiffre clé, titre et cadre. Toute la carte est cliquable. */
export default function ProjectCard({ p }: { p: Projet }) {
  const t = useT();
  const enCours = p.statut === "En cours";

  return (
    <Link href={`/projets/${p.slug}`} className="card group">
      <p className="flex items-center gap-2 text-[0.875rem] font-semibold text-accent">
        {t(ui.cat[p.categorie])}
        {enCours ? (
          <span className="bg-tint px-2 py-0.5 text-[0.75rem] font-bold text-accent">{t(ui.status.current)}</span>
        ) : null}
      </p>

      {p.chiffre ? (
        <div className="mt-5">
          <p className="text-[2.25rem] font-bold leading-none tracking-[-0.02em] text-ink tabular-nums md:text-[2.5rem]">
            {t(p.chiffre.valeur)}
          </p>
          <p className="mt-2 text-[0.9375rem] leading-snug text-grey">{t(p.chiffre.legende)}</p>
        </div>
      ) : (
        <p className="mt-5 text-[1.125rem] font-semibold leading-snug text-ink">{t(p.resultat)}</p>
      )}

      <h3 className="mt-6 border-t border-line pt-4 text-[1.0625rem] font-bold leading-snug text-ink transition-colors duration-200 group-hover:text-accent">
        {t(p.titre)}
      </h3>
      <p className="mt-auto pt-3 text-[0.875rem] text-grey">
        {t(p.cadre)}
        {p.annee ? `, ${p.annee}` : ""}
      </p>
    </Link>
  );
}
