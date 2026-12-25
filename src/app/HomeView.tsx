"use client";

import Link from "next/link";
import { projets } from "@/data/projets";
import type { NoteMeta } from "@/lib/revue";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import CvButton from "@/components/CvButton";
import NowPanel from "@/components/NowPanel";

const completed = projets.filter((p) => p.statut !== "En cours");
const highlights = completed.slice(0, 6);

export default function HomeView({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();
  const [featured] = notes;

  return (
    <>
      {/* Ouverture */}
      <section className="mx-auto grid w-full max-w-6xl gap-x-14 gap-y-14 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7">
          <h1 className="display">{t(ui.hero.title)}</h1>
          <p className="lead mt-7 max-w-[36rem]">{t(ui.hero.lead)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/projets" className="btn btn-primary">
              {t(ui.hero.ctaProjects)}
            </Link>
            <CvButton />
          </div>
        </div>
        <div className="md:col-span-5 md:pt-2">
          <NowPanel />
        </div>
      </section>

      {/* Projets */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t-2 border-ink pt-4">
          <h2 className="h2">{t(ui.home.projectsTitle)}</h2>
          <Link href="/projets" className="link small">
            {t(ui.home.allProjects)} ({completed.length})
          </Link>
        </div>
        <p className="small mt-2 max-w-xl">{t(ui.home.projectsIntro)}</p>

        <div className="mt-8">
          <div className="meta hidden grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_9.5rem] gap-x-8 border-b border-rule pb-2 md:grid">
            <span>{t(ui.home.colProject)}</span>
            <span>{t(ui.home.colResult)}</span>
            <span className="text-right">{t(ui.home.colContext)}</span>
          </div>
          <ul>
            {highlights.map((p) => (
              <li key={p.slug} className="border-b border-rule">
                <Link
                  href={`/projets#${p.slug}`}
                  className="index-row -mx-2 grid gap-x-8 gap-y-1 px-2 py-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_9.5rem] md:py-5"
                >
                  <span className="index-title serif text-[1.1875rem] font-[500] leading-snug">{t(p.titre)}</span>
                  <span className="small">{t(p.resultat)}</span>
                  <span className="meta md:text-right">{t(p.contexte)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Revue macro */}
      {featured ? (
        <section className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t-2 border-ink pt-4">
            <h2 className="h2">{t(ui.home.revueTitle)}</h2>
            <Link href="/revue" className="link small">
              {t(ui.home.allNotes)}
            </Link>
          </div>

          <article className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-12">
            {featured.image ? (
              <Link
                href={`/revue/${featured.slug}`}
                className="group block md:col-span-5"
                aria-label={featured.titre}
                tabIndex={-1}
              >
                {/* Schéma SVG statique : <img> natif suffit */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt=""
                  className="w-full border-y border-rule bg-surface px-3 py-5 transition-opacity duration-200 group-hover:opacity-90"
                />
              </Link>
            ) : null}
            <div className={featured.image ? "md:col-span-7" : "md:col-span-12"}>
              <p className="meta num">
                {featured.dateLabel}. {featured.minutes} {t(ui.revue.minutes)}
              </p>
              <h3 className="h2 mt-2">
                <Link href={`/revue/${featured.slug}`} className="hover:text-green">
                  {featured.titre}
                </Link>
              </h3>
              {featured.sousTitre ? <p className="lead mt-2 italic">{featured.sousTitre}</p> : null}
              <p className="reading mt-4 max-w-xl text-ink-2">{featured.resume}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <Link href={`/revue/${featured.slug}`} className="link font-medium">
                  {t(ui.home.readNote)}
                </Link>
                {lang === "en" ? <span className="meta">{t(ui.home.frenchOnly)}</span> : null}
              </p>
            </div>
          </article>
        </section>
      ) : null}
    </>
  );
}
