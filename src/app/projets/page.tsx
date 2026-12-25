"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { categories, projets, type Categorie } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero } from "@/components/blocks";
import ProjectCard from "@/components/ProjectCard";
import { WRAP } from "@/lib/layout";

type Filtre = "tous" | "en-cours" | Categorie;

/* En cours d'abord, puis l'ordre des catégories, puis le plus récent. */
const ordre = [...projets].sort((a, b) => {
  const ea = a.statut === "En cours" ? 0 : 1;
  const eb = b.statut === "En cours" ? 0 : 1;
  if (ea !== eb) return ea - eb;
  const ca = categories.indexOf(a.categorie);
  const cb = categories.indexOf(b.categorie);
  if (ca !== cb) return ca - cb;
  return (b.annee || "0").localeCompare(a.annee || "0");
});

export default function ProjetsPage() {
  const t = useT();
  const router = useRouter();
  const [filtre, setFiltre] = useState<Filtre>("tous");

  // Anciennes adresses du type /projets#slug : redirige vers la page du projet.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (hash && projets.some((p) => p.slug === hash)) router.replace(`/projets/${hash}`);
  }, [router]);

  const filtres: { id: Filtre; label: string; n: number }[] = [
    { id: "tous" as Filtre, label: t(ui.projets.all), n: projets.length },
    { id: "en-cours" as Filtre, label: t(ui.projets.ongoing), n: projets.filter((p) => p.statut === "En cours").length },
    ...categories.map((c): { id: Filtre; label: string; n: number } => ({
      id: c,
      label: t(ui.cat[c]),
      n: projets.filter((p) => p.categorie === c).length,
    })),
  ].filter((f) => f.n > 0);

  const liste = ordre.filter((p) =>
    filtre === "tous" ? true : filtre === "en-cours" ? p.statut === "En cours" : p.categorie === filtre,
  );

  return (
    <>
      <Hero title={t(ui.projets.title)} lead={<p>{t(ui.projets.about)}</p>} />

      <div className={`${WRAP} pb-20 pt-10 md:pb-28 md:pt-14`}>
        <div role="group" aria-label={t(ui.projets.filter)} className="flex flex-wrap gap-2">
          {filtres.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={filtre === f.id} onClick={() => setFiltre(f.id)}>
              {f.label}
              <span className="text-[0.8125rem] opacity-70">{f.n}</span>
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {liste.map((p) => (
            <li key={p.slug}>
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
