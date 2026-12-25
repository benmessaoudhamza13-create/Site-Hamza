"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import type { NoteMeta } from "@/lib/revue";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

export default function RevueIndex({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const [q, setQ] = useState("");

  const needle = q.trim().toLowerCase();
  const matches = (n: NoteMeta) =>
    !needle ||
    [n.titre, n.sousTitre ?? "", n.resume, n.categorie, n.dateLabel].some((s) => s.toLowerCase().includes(needle));

  const [latest, ...rest] = notes;
  const showLatest = latest ? matches(latest) : false;
  const archive = rest.filter(matches);

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8 md:pt-20">
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="max-w-3xl">
          <h1 className="h1">{t(ui.revue.title)}</h1>
          <p className="lead mt-5">{t(ui.revue.intro)}</p>
        </div>
        {notes.length > 1 ? (
          <label className="relative block w-full sm:w-72">
            <span className="sr-only">{t(ui.revue.search)}</span>
            <Search size={15} strokeWidth={1.6} aria-hidden className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-ink-3" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t(ui.revue.search)}
              className="w-full border-b border-rule-strong bg-transparent py-2 pl-6 text-[0.9375rem] placeholder:text-ink-3 focus:border-ink focus:outline-none"
            />
          </label>
        ) : null}
      </header>

      {latest && showLatest ? (
        <article className="mt-14 grid gap-x-14 gap-y-8 border-t-2 border-ink pt-6 md:grid-cols-12">
          <div className={latest.image ? "md:col-span-7" : "md:col-span-12"}>
            <p className="meta num">
              {t(ui.revue.latest)}. {latest.dateLabel}. {latest.minutes} {t(ui.revue.minutes)}
            </p>
            <h2 className="h1 mt-3">
              <Link href={`/revue/${latest.slug}`} className="hover:text-green">
                {latest.titre}
              </Link>
            </h2>
            {latest.sousTitre ? <p className="lead mt-3 italic">{latest.sousTitre}</p> : null}
            <p className="reading mt-5 max-w-xl text-ink-2">{latest.resume}</p>
            <p className="mt-6 flex flex-wrap gap-3">
              <Link href={`/revue/${latest.slug}`} className="btn btn-primary">
                {t(ui.revue.read)}
              </Link>
              {latest.pdf ? (
                <a href={latest.pdf} download className="btn btn-plain">
                  {t(ui.revue.download)}
                </a>
              ) : null}
            </p>
          </div>
          {latest.image ? (
            <Link href={`/revue/${latest.slug}`} tabIndex={-1} aria-hidden className="block md:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={latest.image} alt="" className="w-full border-y border-rule bg-surface px-3 py-5" />
            </Link>
          ) : null}
        </article>
      ) : null}

      {archive.length > 0 ? (
        <section className="mt-16" aria-labelledby="archive">
          <h2 id="archive" className="section-label border-b-2 border-ink pb-2">
            {t(ui.revue.archive)}
          </h2>
          <ul>
            {archive.map((n) => (
              <li key={n.slug} className="border-b border-rule">
                <Link
                  href={`/revue/${n.slug}`}
                  className="index-row -mx-2 grid gap-x-8 gap-y-1 px-2 py-5 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)]"
                >
                  <span className="meta num pt-1">{n.dateLabel}</span>
                  <span className="index-title serif text-[1.25rem] font-[500] leading-snug">{n.titre}</span>
                  <span className="small">{n.resume}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {!showLatest && archive.length === 0 ? <p className="small py-10">{t(ui.revue.noResult)}</p> : null}
    </div>
  );
}
