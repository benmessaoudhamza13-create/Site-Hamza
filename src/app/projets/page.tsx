"use client";

import { Fragment, useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projets, type Projet } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { BackLink, LangToggle } from "@/components/kit";

/* En cours d'abord, puis du plus récent au plus ancien ; années inconnues à la fin. */
const rows = [...projets].sort((a, b) => {
  if ((a.statut === "En cours") !== (b.statut === "En cours")) return a.statut === "En cours" ? -1 : 1;
  return (b.annee || "0").localeCompare(a.annee || "0");
});

function DocLink({ p, className = "" }: { p: Projet; className?: string }) {
  const t = useT();
  if (!p.document) return null;
  return (
    <a
      className={`group/link inline-flex items-baseline text-sm font-medium leading-tight text-slate-400 hover:text-teal-300 focus-visible:text-teal-300 ${className}`}
      href={p.document}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${t(p.titre)}, PDF ${t(ui.newTab)}`}
    >
      <span>
        {t(ui.pdf)}
        <ArrowUpRight
          aria-hidden
          strokeWidth={2}
          className="ml-1 inline-block h-3.5 w-3.5 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
        />
      </span>
    </a>
  );
}

export default function ProjetsArchive() {
  const t = useT();
  const [open, setOpen] = useState<string | null>(null);

  // Ouvre le projet visé par l'ancre (#slug) à l'arrivée sur la page.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash || !projets.some((p) => p.slug === hash)) return;
    const id = requestAnimationFrame(() => {
      setOpen(hash);
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "center" }));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const th = "py-4 pr-8 text-sm font-semibold text-slate-200";

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-24">
      <div className="flex items-start justify-between gap-6">
        <BackLink label={t(ui.nav.back)} />
        <LangToggle className="mt-1" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">{t(ui.archive.title)}</h1>
      <p className="mt-4 max-w-xl leading-normal">{t(ui.archive.intro)}</p>

      <table id="content" className="mt-12 w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-slate-300/10 bg-slate-900/75 backdrop-blur">
          <tr>
            <th className={th}>{t(ui.archive.year)}</th>
            <th className={th}>{t(ui.archive.project)}</th>
            <th className={`${th} hidden lg:table-cell`}>{t(ui.archive.madeAt)}</th>
            <th className={`${th} hidden lg:table-cell`}>{t(ui.archive.methods)}</th>
            <th className={`${th} hidden sm:table-cell`}>{t(ui.archive.link)}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => {
            const isOpen = open === p.slug;
            const detailId = `${p.slug}-detail`;
            return (
              <Fragment key={p.slug}>
                <tr id={p.slug} className={`scroll-mt-24 ${isOpen ? "" : "border-b border-slate-300/10"}`}>
                  <td className="py-4 pr-4 align-top text-sm">
                    <div className="translate-y-px">{p.annee}</div>
                  </td>
                  <td className="py-4 pr-4 align-top leading-snug">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : p.slug)}
                      aria-expanded={isOpen}
                      aria-controls={detailId}
                      className="group text-left font-semibold text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                    >
                      {t(p.titre)}
                      <ChevronDown
                        aria-hidden
                        strokeWidth={2}
                        className={`ml-1 inline-block h-4 w-4 translate-y-px text-slate-500 transition-transform group-hover:text-teal-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {p.statut === "En cours" ? (
                      <span className="ml-2 inline-block rounded-full bg-teal-400/10 px-2.5 py-0.5 text-xs font-medium leading-5 text-teal-300">
                        {t(ui.status.current)}
                      </span>
                    ) : null}
                    <p className="mt-1 text-sm font-normal text-slate-400">{t(p.resultat)}</p>
                    <DocLink p={p} className="mt-2 sm:hidden" />
                  </td>
                  <td className="hidden py-4 pr-4 align-top text-sm lg:table-cell">
                    <div className="translate-y-px">{t(p.cadre)}</div>
                  </td>
                  <td className="hidden py-4 pr-4 align-top lg:table-cell">
                    <ul className="flex -translate-y-1.5 flex-wrap">
                      {t(p.methodes).map((m) => (
                        <li key={m} className="my-1 mr-1.5">
                          <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                            {m}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="hidden py-4 align-top sm:table-cell">
                    <div className="translate-y-px">
                      <DocLink p={p} />
                    </div>
                  </td>
                </tr>
                {isOpen ? (
                  <tr className="border-b border-slate-300/10">
                    <td className="hidden sm:table-cell" />
                    <td id={detailId} colSpan={4} className="pb-8 pr-4 sm:pr-8">
                      <div className="max-w-2xl text-sm leading-normal">
                        <p className="text-slate-500">{t(p.periode)}</p>
                        <p className="mt-3">{t(p.description)}</p>
                        <ul className="mt-3 list-disc space-y-1.5 pl-4 marker:text-teal-300/60">
                          {t(p.details).map((d, i) => (
                            <li key={i}>{d}</li>
                          ))}
                        </ul>
                        {p.credits ? (
                          <p className="mt-3 text-slate-500">
                            {t(ui.archive.madeWith)} {t(p.credits).join(", ")}.
                          </p>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ) : null}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
