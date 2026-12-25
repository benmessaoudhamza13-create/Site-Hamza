"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { categories, projets, type Categorie } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import BlurFade from "@/components/magicui/blur-fade";
import ProjectCard from "@/components/ProjectCard";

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
    <section>
      <BlurFade delay={0.04}>
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">
          {t(ui.projets.title)}{" "}
          <span className="ml-1 rounded-md border bg-card px-2 py-1 text-sm font-normal text-muted-foreground">{projets.length}</span>
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">{t(ui.projets.about)}</p>
      </BlurFade>

      <BlurFade delay={0.08}>
        <div role="group" aria-label={t(ui.projets.filter)} className="flex flex-wrap gap-2">
          {filtres.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={filtre === f.id} onClick={() => setFiltre(f.id)}>
              {f.label}
              <span className="text-xs opacity-60">{f.n}</span>
            </button>
          ))}
        </div>
      </BlurFade>

      <ul className="mt-6 grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2" aria-live="polite">
        {liste.map((p, i) => (
          <li key={p.slug} className="h-full">
            <BlurFade delay={0.12 + i * 0.04} className="h-full">
              <ProjectCard p={p} />
            </BlurFade>
          </li>
        ))}
      </ul>
    </section>
  );
}
