"use client";

import Link from "next/link";
import type { NoteMeta } from "@/lib/revue";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero, Row, Rows } from "@/components/blocks";

export default function RevueIndex({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();

  return (
    <>
      <Hero size="lg">{t(ui.revue.title)}</Hero>

      <Rows>
        <Row label={t(ui.revue.aboutLabel)}>
          <p>{t(ui.revue.about)}</p>
        </Row>

        {notes.map((n, i) => (
          <Row key={n.slug} label={n.dateLabel} line={i === 0}>
            <p>
              <Link href={`/revue/${n.slug}`} className="a text-[1.25rem] md:text-[1.375rem]">
                {n.titre}
              </Link>
              {n.sousTitre ? <span className="block">{n.sousTitre}</span> : null}
            </p>
            <p>{n.resume}</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
              <Link href={`/revue/${n.slug}`} className="a">
                {t(ui.revue.read)}
              </Link>
              {n.pdf ? (
                <a href={n.pdf} download className="a">
                  {t(ui.revue.download)}
                </a>
              ) : null}
              <span>
                {n.minutes} {t(ui.revue.minutes)}
                {lang === "en" ? " (in French)" : ""}
              </span>
            </p>
          </Row>
        ))}
      </Rows>
    </>
  );
}
