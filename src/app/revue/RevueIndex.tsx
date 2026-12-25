"use client";

import type { NoteMeta } from "@/lib/revue";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { ArrowTitle, BackLink, HoverPanel, LangToggle } from "@/components/kit";

export default function RevueIndex({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-24">
      <div className="flex items-start justify-between gap-6">
        <BackLink label={t(ui.nav.back)} />
        <LangToggle className="mt-1" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">{t(ui.revue.title)}</h1>
      <p className="mt-4 max-w-xl leading-normal">{t(ui.revue.intro)}</p>

      <ul id="content" className="group/list mt-16 max-w-3xl">
        {notes.map((n) => (
          <li key={n.slug} className="mb-12">
            <div className="group relative grid grid-cols-8 gap-4 transition-all sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
              <HoverPanel />
              {n.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={n.image}
                  alt=""
                  loading="lazy"
                  width={200}
                  height={125}
                  className="z-10 col-span-2 aspect-[16/10] w-full rounded border-2 border-slate-200/10 bg-white object-contain p-1 transition group-hover:border-slate-200/30"
                />
              ) : (
                <span className="col-span-2" />
              )}
              <div className="z-10 col-span-6">
                <p className="-mt-1 text-sm font-semibold leading-6">
                  {n.dateLabel}
                  <span className="ml-2 font-normal text-slate-500">
                    {n.minutes} {t(ui.minutes)}
                  </span>
                </p>
                <h2 className="-mt-1">
                  <ArrowTitle href={`/revue/${n.slug}`}>{n.titre}</ArrowTitle>
                </h2>
                {n.sousTitre ? <p className="mt-1 text-sm text-slate-300">{n.sousTitre}</p> : null}
                <p className="mt-2 text-sm leading-normal">{n.resume}</p>
                {lang === "en" ? <p className="mt-2 text-xs text-slate-500">{t(ui.frenchOnly)}</p> : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
