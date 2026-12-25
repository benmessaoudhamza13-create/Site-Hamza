"use client";

import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import { FileDown } from "lucide-react";
import type { Note } from "@/lib/revue";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { BackLink, LangToggle } from "@/components/kit";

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
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-24">
      <div className="flex items-start justify-between gap-6">
        <BackLink href="/revue" label={t(ui.revue.all)} />
        <LangToggle className="mt-1" />
      </div>

      <article id="content" className="mt-10 max-w-2xl">
        <header>
          <p className="text-sm font-semibold">
            {note.dateLabel}
            <span className="ml-2 font-normal text-slate-500">
              {note.minutes} {t(ui.minutes)}
            </span>
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">{note.titre}</h1>
          {note.sousTitre ? <p className="mt-4 text-lg leading-snug text-slate-300">{note.sousTitre}</p> : null}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span>
              <Link href="/" className="font-medium text-slate-200 hover:text-teal-300">
                Hamza Benmessaoud
              </Link>
            </span>
            {note.pdf ? (
              <a href={note.pdf} download className="inline-flex items-center gap-1.5 font-medium text-teal-300 hover:text-teal-200">
                <FileDown aria-hidden className="h-4 w-4" strokeWidth={2} />
                {t(ui.revue.download)}
              </a>
            ) : null}
          </div>
        </header>

        <div className="prose-revue mt-10 border-t border-slate-300/10 pt-10">
          <ReactMarkdown components={components}>{note.body}</ReactMarkdown>
        </div>
      </article>

      {newer || older ? (
        <nav className="mt-16 grid max-w-2xl gap-6 border-t border-slate-300/10 pt-8 sm:grid-cols-2" aria-label={t(ui.revue.others)}>
          {older ? (
            <Link href={`/revue/${older.slug}`} className="group">
              <span className="block text-xs font-bold uppercase tracking-widest text-slate-500">{t(ui.revue.previous)}</span>
              <span className="mt-1 block font-medium leading-snug text-slate-200 group-hover:text-teal-300">{older.titre}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link href={`/revue/${newer.slug}`} className="group sm:text-right">
              <span className="block text-xs font-bold uppercase tracking-widest text-slate-500">{t(ui.revue.next)}</span>
              <span className="mt-1 block font-medium leading-snug text-slate-200 group-hover:text-teal-300">{newer.titre}</span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
