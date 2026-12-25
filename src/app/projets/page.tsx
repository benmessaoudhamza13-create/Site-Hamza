"use client";

import { useEffect, useState } from "react";
import { ChevronDown, FileText, Download } from "lucide-react";
import PdfModal from "@/components/PdfModal";
import { categories, projets, type Categorie, type Projet } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

const completed = projets.filter((p) => p.statut !== "En cours");
const ongoing = projets.filter((p) => p.statut === "En cours");
const presentCats = categories.filter((c) => completed.some((p) => p.categorie === c));

export default function ProjetsPage() {
  const t = useT();
  const [filter, setFilter] = useState<Categorie | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const [doc, setDoc] = useState<{ src: string; title: string } | null>(null);

  // Ouvre le projet visé par l'ancre (#slug) à l'arrivée sur la page.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash || !projets.some((p) => p.slug === hash)) return;
    const id = requestAnimationFrame(() => {
      setOpen(hash);
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const shown = completed.filter((p) => filter === "all" || p.categorie === filter);
  const toggle = (slug: string) => setOpen(open === slug ? null : slug);
  const openDoc = (p: Projet) => p.document && setDoc({ src: p.document, title: t(p.titre) });

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
      <header className="max-w-3xl">
        <h1 className="h1">{t(ui.projets.title)}</h1>
        <p className="lead mt-5">{t(ui.projets.intro)}</p>
      </header>

      {/* Filtres */}
      <div
        role="group"
        aria-label={t(ui.projets.filterLabel)}
        className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-b-2 border-ink"
      >
        {(["all", ...presentCats] as const).map((c) => {
          const count = c === "all" ? completed.length : completed.filter((p) => p.categorie === c).length;
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={active}
              className={`-mb-[2px] border-b-2 pb-2 text-[0.9375rem] transition-colors duration-150 ${
                active ? "border-green font-medium text-ink" : "border-transparent text-ink-2 hover:text-ink"
              }`}
            >
              {c === "all" ? t(ui.projets.all) : t(ui.cat[c])} <span className="meta num">{count}</span>
            </button>
          );
        })}
      </div>

      <ul>
        {shown.map((p) => (
          <ProjectRow
            key={p.slug}
            p={p}
            isOpen={open === p.slug}
            onToggle={() => toggle(p.slug)}
            onOpenDoc={() => openDoc(p)}
          />
        ))}
      </ul>
      {shown.length === 0 ? <p className="small py-10">{t(ui.projets.noResult)}</p> : null}

      {ongoing.length > 0 ? (
        <section className="mt-20" aria-labelledby="en-cours">
          <div className="border-b-2 border-ink pb-3">
            <h2 id="en-cours" className="h2">
              {t(ui.projets.ongoingTitle)}
            </h2>
            <p className="small mt-1">{t(ui.projets.ongoingIntro)}</p>
          </div>
          <ul>
            {ongoing.map((p) => (
              <ProjectRow
                key={p.slug}
                p={p}
                ongoing
                isOpen={open === p.slug}
                onToggle={() => toggle(p.slug)}
                onOpenDoc={() => openDoc(p)}
              />
            ))}
          </ul>
        </section>
      ) : null}

      <PdfModal open={doc !== null} onClose={() => setDoc(null)} src={doc?.src ?? ""} title={doc?.title ?? ""} />
    </div>
  );
}

function ProjectRow({
  p,
  isOpen,
  onToggle,
  onOpenDoc,
  ongoing = false,
}: {
  p: Projet;
  isOpen: boolean;
  onToggle: () => void;
  onOpenDoc: () => void;
  ongoing?: boolean;
}) {
  const t = useT();
  const bodyId = `${p.slug}-detail`;

  return (
    <li id={p.slug} className="scroll-mt-24 border-b border-rule">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={bodyId}
        className={`index-row -mx-2 grid w-[calc(100%+1rem)] gap-x-8 gap-y-1 px-2 py-5 text-left md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_10rem_1.25rem] ${
          isOpen ? "bg-paper-deep" : ""
        }`}
      >
        <span className="index-title serif text-[1.25rem] font-[500] leading-snug">
          {t(p.titre)}
          {ongoing ? <span className="meta ml-3 whitespace-nowrap font-sans font-medium text-green">{t(ui.status.current)}</span> : null}
        </span>
        <span className="small">{t(p.resultat)}</span>
        <span className="meta md:text-right">{t(p.contexte)}</span>
        <ChevronDown
          size={18}
          strokeWidth={1.6}
          aria-hidden
          className={`hidden text-ink-3 transition-transform duration-200 md:block ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen ? (
        <div id={bodyId} className="opening grid gap-x-8 gap-y-6 pb-10 pt-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <p className="meta">{t(p.periode)}</p>
            <p className="reading mt-3">{t(p.description)}</p>
            <ul className="dash-list reading mt-4 space-y-2 text-ink-2">
              {t(p.details).map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="md:pt-6">
            <dl className="small space-y-3">
              <div>
                <dt className="font-medium text-ink">{t(ui.projets.methods)}</dt>
                <dd>{t(p.methodes).join(", ")}</dd>
              </div>
              {p.credits ? (
                <div>
                  <dt className="font-medium text-ink">{t(ui.projets.madeWith)}</dt>
                  <dd>{t(p.credits).join(", ")}</dd>
                </div>
              ) : null}
            </dl>
            {p.document ? (
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={onOpenDoc} className="btn btn-primary">
                  <FileText size={15} strokeWidth={1.6} aria-hidden />
                  {t(ui.projets.readDoc)}
                </button>
                <a href={p.document} download className="btn btn-plain">
                  <Download size={15} strokeWidth={1.6} aria-hidden />
                  {t(ui.projets.download)}
                </a>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </li>
  );
}
