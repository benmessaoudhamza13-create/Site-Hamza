"use client";

import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { projets } from "@/data/projets";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero, Row, Rows } from "@/components/blocks";

export default function ProjetView({ slug, nextSlug }: { slug: string; nextSlug: string }) {
  const t = useT();
  const { lang } = useLang();
  const p = projets.find((x) => x.slug === slug)!;
  const next = projets.find((x) => x.slug === nextSlug)!;

  return (
    <>
      <Hero
        compact
        title={t(p.titre)}
        lead={
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-accent">{t(ui.cat[p.categorie])}</span>
            <span>
              {t(p.cadre)}
              {p.annee ? `, ${p.annee}` : ""}
            </span>
            {p.statut === "En cours" ? (
              <span className="bg-tint px-2 py-0.5 text-[0.8125rem] font-bold text-accent">{t(ui.status.current)}</span>
            ) : null}
          </p>
        }
        aside={
          p.chiffre ? (
            <div className="border-l-4 border-accent bg-white px-6 py-5">
              <p className="text-[2.5rem] font-bold leading-none tracking-[-0.02em] text-ink tabular-nums">{t(p.chiffre.valeur)}</p>
              <p className="mt-2 text-[0.9375rem] leading-snug text-grey">{t(p.chiffre.legende)}</p>
            </div>
          ) : undefined
        }
      />

      <Rows>
        <Row label={t(ui.projets.context)}>
          <p>{t(p.periode)}</p>
        </Row>

        <Row label={t(ui.projets.result)}>
          <p>
            <strong>{t(p.resultat)}.</strong>
          </p>
        </Row>

        <Row label={t(ui.projets.what)}>
          <p>{t(p.description)}</p>
        </Row>

        <Row label={t(ui.projets.did)}>
          <ul className="dash space-y-3">
            {t(p.details).map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </Row>

        <Row label={t(ui.projets.methods)}>
          <p>{t(p.methodes).join(", ")}.</p>
        </Row>

        {p.credits ? (
          <Row label={t(ui.projets.madeWith)}>
            <p>{t(p.credits).join(", ")}.</p>
          </Row>
        ) : null}

        {p.document ? (
          <Row label={t(ui.projets.document)} line>
            {p.vignette ? (
              <a href={p.document} target="_blank" rel="noreferrer noopener" className="block max-w-[420px] bg-hero p-3 transition-opacity hover:opacity-85">
                {/* Haut de la première page du document */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.vignette} alt="" width={640} height={400} className="block w-full shadow-[0_2px_10px_rgba(0,0,0,0.12)]" />
              </a>
            ) : null}
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={p.document} target="_blank" rel="noreferrer noopener" className="btn btn-accent">
                <FileText aria-hidden className="h-4 w-4" strokeWidth={2} />
                {t(ui.projets.readPdf)}
              </a>
              <a href={p.document} download className="btn btn-line">
                <Download aria-hidden className="h-4 w-4" strokeWidth={2} />
                {t(ui.projets.download)}
              </a>
            </div>
          </Row>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-baseline sm:justify-between">
          <Link href="/projets" className="a inline-flex items-center gap-2">
            <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={2.5} />
            {t(ui.projets.back)}
          </Link>
          <p className="row-text">
            {t(ui.projets.next)}
            {lang === "fr" ? "\u202F:" : ":"}{" "}
            <Link href={`/projets/${next.slug}`} className="a">
              {t(next.titre)}
            </Link>
          </p>
        </div>
      </Rows>
    </>
  );
}
