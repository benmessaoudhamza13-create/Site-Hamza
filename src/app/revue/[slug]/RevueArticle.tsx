"use client";

import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import { ArrowLeft, FileDown } from "lucide-react";
import type { Note } from "@/lib/revue";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero } from "@/components/blocks";
import { WRAP } from "@/lib/layout";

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
    <article>
      <Hero size="lg">
        {note.titre}
        {note.sousTitre ? (
          <span className="mt-4 block text-[1.25rem] font-semibold leading-snug text-grey md:text-[1.5rem]">{note.sousTitre}</span>
        ) : null}
      </Hero>

      <div className={`${WRAP} pt-14 md:pt-20`}>
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-[42%_1fr]">
          <aside className="row-text space-y-2 text-[1rem] md:sticky md:top-32 md:self-start">
            <p className="row-label">{note.dateLabel}</p>
            <p>
              {t(ui.revue.by)} <strong>Hamza Benmessaoud</strong>
            </p>
            <p>
              {note.minutes} {t(ui.revue.minutes)}
            </p>
            {note.pdf ? (
              <p className="pt-2">
                <a href={note.pdf} download className="a inline-flex items-center gap-2">
                  <FileDown aria-hidden className="h-4 w-4" strokeWidth={2} />
                  {t(ui.revue.download)}
                </a>
              </p>
            ) : null}
            <p className="pt-2">
              <Link href="/revue" className="a inline-flex items-center gap-2">
                <ArrowLeft aria-hidden className="h-4 w-4" strokeWidth={2.5} />
                {t(ui.revue.back)}
              </Link>
            </p>
          </aside>

          <div className="prose-revue max-w-[40rem]">
            <ReactMarkdown components={components}>{note.body}</ReactMarkdown>
          </div>
        </div>

        {newer || older ? (
          <nav className="mt-16 grid gap-6 border-t border-line pt-10 md:grid-cols-[42%_1fr] md:gap-x-10" aria-label={t(ui.revue.back)}>
            <div>
              {older ? (
                <Link href={`/revue/${older.slug}`} className="group block">
                  <span className="row-label block">{t(ui.revue.previous)}</span>
                  <span className="row-text block group-hover:text-accent">{older.titre}</span>
                </Link>
              ) : null}
            </div>
            <div>
              {newer ? (
                <Link href={`/revue/${newer.slug}`} className="group block">
                  <span className="row-label block">{t(ui.revue.next)}</span>
                  <span className="row-text block group-hover:text-accent">{newer.titre}</span>
                </Link>
              ) : null}
            </div>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
