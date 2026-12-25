"use client";

import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import { FileDown } from "lucide-react";
import type { Note } from "@/lib/revue";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

type Neighbour = { slug: string; titre: string } | undefined;

/* Rendu markdown vers les composants du site (liens externes, figures légendées). */
const components: Components = {
  a: ({ href = "", children }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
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
    <article className="mx-auto w-full max-w-6xl px-5 pt-10 sm:px-8 md:pt-14">
      <Link href="/revue" className="link small">
        {t(ui.revue.back)}
      </Link>

      <header className="mt-10 max-w-3xl">
        <p className="meta num">
          {note.categorie}. {note.dateLabel}. {note.minutes} {t(ui.revue.minutes)}
        </p>
        <h1 className="display mt-4">{note.titre}</h1>
        {note.sousTitre ? <p className="lead mt-4 italic">{note.sousTitre}</p> : null}
        <p className="small mt-6">Hamza Benmessaoud</p>
      </header>

      <div className="mt-10 grid gap-x-14 border-t-2 border-ink pt-8 lg:grid-cols-12">
        <div className="prose-revue lg:col-span-8 max-w-[40rem]">
          <ReactMarkdown components={components}>{note.body}</ReactMarkdown>
        </div>

        {note.pdf ? (
          <aside className="mt-12 lg:col-span-4 lg:mt-1">
            <div className="lg:sticky lg:top-24 border-t border-rule pt-4">
              <p className="h3">{t(ui.revue.pdfNote)}</p>
              <p className="small mt-1">{t(ui.revue.pdfHint)}</p>
              <a href={note.pdf} download className="btn btn-plain mt-4">
                <FileDown size={15} strokeWidth={1.6} aria-hidden />
                {t(ui.revue.download)}
              </a>
            </div>
          </aside>
        ) : null}
      </div>

      {newer || older ? (
        <nav className="mt-16 grid max-w-[40rem] gap-6 border-t border-rule pt-6 sm:grid-cols-2" aria-label={t(ui.revue.others)}>
          {older ? (
            <Link href={`/revue/${older.slug}`} className="group">
              <span className="meta block">{t(ui.revue.previous)}</span>
              <span className="serif mt-1 block text-lg leading-snug group-hover:text-green">{older.titre}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/revue/${newer.slug}`} className="group sm:text-right">
              <span className="meta block">{t(ui.revue.next)}</span>
              <span className="serif mt-1 block text-lg leading-snug group-hover:text-green">{newer.titre}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
