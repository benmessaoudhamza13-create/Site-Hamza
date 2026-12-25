"use client";

import Link from "next/link";
import type { NoteMeta } from "@/lib/revue";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero } from "@/components/blocks";
import { WRAP } from "@/lib/layout";

export default function RevueIndex({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();

  return (
    <>
      <Hero title={t(ui.revue.title)} lead={<p>{t(ui.revue.about)}</p>} />

      <div className={`${WRAP} pb-20 pt-10 md:pb-28 md:pt-14`}>
        <ul className="grid gap-6">
          {notes.map((n) => (
            <li key={n.slug}>
              <Link href={`/revue/${n.slug}`} className="card group grid! gap-0 p-0! md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                <div className="flex flex-col p-6 md:p-10">
                  <p className="text-[0.875rem] font-semibold text-accent">{n.dateLabel}</p>
                  <h2 className="mt-3 text-[1.625rem] font-bold leading-tight text-ink transition-colors duration-200 group-hover:text-accent md:text-[2rem]">
                    {n.titre}
                  </h2>
                  {n.sousTitre ? <p className="mt-2 text-[1.0625rem] font-semibold text-grey">{n.sousTitre}</p> : null}
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-body">{n.resume}</p>
                  <p className="mt-auto pt-6 font-bold text-accent">
                    {t(ui.revue.read)}
                    <span className="ml-3 font-normal text-grey">
                      {n.minutes} {t(ui.revue.minutes)}
                      {lang === "en" ? " (in French)" : ""}
                    </span>
                  </p>
                </div>
                {n.image ? (
                  <div className="flex items-center justify-center border-t border-line p-6 md:border-l md:border-t-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={n.image} alt="" className="h-auto w-full max-w-[28rem]" />
                  </div>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
