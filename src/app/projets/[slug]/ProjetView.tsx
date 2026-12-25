"use client";

import Link from "next/link";
import { ArrowLeft, ChevronRight, Download, FileText } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { projets } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

function Bloc({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xl font-bold">{titre}</h2>
      <div className="space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export default function ProjetView({ slug, nextSlug }: { slug: string; nextSlug: string }) {
  const t = useT();
  const p = projets.find((x) => x.slug === slug)!;
  const next = projets.find((x) => x.slug === nextSlug)!;

  return (
    <article className="flex flex-col gap-10">
      <BlurFade delay={0.04}>
        <Link href="/projets" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden />
          {t(ui.projets.back)}
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-md border px-2 py-0.5 font-medium">{t(ui.cat[p.categorie])}</span>
          {p.statut === "En cours" ? (
            <span className="rounded-md bg-primary px-2 py-0.5 font-medium text-primary-foreground">{t(ui.status.current)}</span>
          ) : null}
          <span className="text-muted-foreground">
            {t(p.cadre)}
            {p.annee ? `, ${p.annee}` : ""}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tighter sm:text-4xl">{t(p.titre)}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{t(p.periode)}</p>
      </BlurFade>

      <BlurFade delay={0.08}>
        <div className="rounded-xl border bg-muted px-6 py-5">
          {p.chiffre ? (
            <>
              <p className="text-4xl font-semibold tracking-tighter tabular-nums">{t(p.chiffre.valeur)}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t(p.chiffre.legende)}</p>
            </>
          ) : null}
          <p className={p.chiffre ? "mt-4 border-t pt-4 text-sm font-medium" : "text-lg font-semibold tracking-tight"}>
            {t(p.resultat)}.
          </p>
        </div>
      </BlurFade>

      <BlurFade delay={0.12} className="flex flex-col gap-10">
        <Bloc titre={t(ui.projets.what)}>
          <p>{t(p.description)}</p>
        </Bloc>

        <Bloc titre={t(ui.projets.did)}>
          <ul className="dash space-y-2">
            {t(p.details).map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </Bloc>

        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">{t(ui.projets.methods)}</h2>
          <div className="flex flex-wrap gap-2">
            {t(p.methodes).map((m) => (
              <span key={m} className="flex h-8 w-fit items-center rounded-xl border px-4 text-sm font-medium ring-2 ring-border/20">
                {m}
              </span>
            ))}
          </div>
        </section>

        {p.credits ? (
          <Bloc titre={t(ui.projets.madeWith)}>
            <p>{t(p.credits).join(", ")}.</p>
          </Bloc>
        ) : null}

        {p.document ? (
          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold">{t(ui.projets.document)}</h2>
            <div className="overflow-hidden rounded-xl border">
              {p.vignette ? (
                <a href={p.document} target="_blank" rel="noopener noreferrer" className="block bg-muted p-4 transition-opacity hover:opacity-90">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.vignette} alt="" width={640} height={400} className="mx-auto block w-full max-w-sm rounded-md border shadow-sm" />
                </a>
              ) : null}
              <div className="flex flex-wrap gap-2 p-4">
                <a href={p.document} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <FileText className="size-4" aria-hidden />
                  {t(ui.projets.readPdf)}
                </a>
                <a href={p.document} download className="btn btn-outline">
                  <Download className="size-4" aria-hidden />
                  {t(ui.projets.download)}
                </a>
              </div>
            </div>
          </section>
        ) : null}
      </BlurFade>

      <Link
        href={`/projets/${next.slug}`}
        className="group flex items-center justify-between gap-4 rounded-xl border p-5 transition-all duration-200 hover:ring-2 hover:ring-muted"
      >
        <span className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{t(ui.projets.next)}</span>
          <span className="font-semibold leading-snug">{t(next.titre)}</span>
        </span>
        <ChevronRight className="size-5 flex-none text-muted-foreground transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
    </article>
  );
}
