"use client";

import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import { ArrowLeft, FileDown } from "lucide-react";
import type { Note } from "@/lib/revue";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import BlurFade from "@/components/magicui/blur-fade";

type Neighbour = { slug: string; titre: string } | undefined;

/* Rendu markdown vers les composants du site (liens externes, figures légendées). */
const components: Components = {
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined}>
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => (
    <figure>
      {/* Schémas SVG statiques : <img> natif, next/image n'apporte rien ici */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />
      {alt ? <figcaption>{alt}</figcaption> : null}
    </figure>
  ),
  // Un paragraphe qui ne contient qu'une image devient la figure elle-même.
  p: ({ node, children }) => {
    const only = node?.children?.length === 1 ? node.children[0] : undefined;
    if (only && only.type === "element" && only.tagName === "img") return <>{children}</>;
    return <p>{children}</p>;
  },
};

export default function RevueArticle({
  note,
  newer,
  older,
}: {
  note: Note;
  newer: Neighbour;
  older: Neighbour;
}) {
  const t = useT();

  return (
    <article className="flex flex-col gap-10">
      <BlurFade delay={0.04}>
        <Link href="/revue" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden />
          {t(ui.revue.back)}
        </Link>
        <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-tighter sm:text-4xl">{note.titre}</h1>
        {note.sousTitre ? <p className="mt-3 text-lg text-muted-foreground">{note.sousTitre}</p> : null}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span>{note.dateLabel}</span>
          <span>
            {t(ui.revue.by)} <span className="font-medium text-foreground">Hamza Benmessaoud</span>
          </span>
          <span>
            {note.minutes} {t(ui.revue.minutes)}
          </span>
          {note.pdf ? (
            <a href={note.pdf} download className="a inline-flex items-center gap-1.5">
              <FileDown aria-hidden className="size-4" />
              {t(ui.revue.download)}
            </a>
          ) : null}
        </div>
      </BlurFade>

      <BlurFade delay={0.08}>
        <div className="prose-revue">
          <ReactMarkdown components={components}>{note.body}</ReactMarkdown>
        </div>
      </BlurFade>

      {newer || older ? (
        <nav className="grid gap-3 sm:grid-cols-2" aria-label={t(ui.revue.back)}>
          {older ? (
            <Link href={`/revue/${older.slug}`} className="rounded-xl border p-5 transition-all hover:ring-2 hover:ring-muted">
              <span className="block text-xs text-muted-foreground">{t(ui.revue.previous)}</span>
              <span className="mt-1 block font-semibold">{older.titre}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/revue/${newer.slug}`} className="rounded-xl border p-5 text-right transition-all hover:ring-2 hover:ring-muted">
              <span className="block text-xs text-muted-foreground">{t(ui.revue.next)}</span>
              <span className="mt-1 block font-semibold">{newer.titre}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
