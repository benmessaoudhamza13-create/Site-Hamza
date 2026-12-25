"use client";

import Link from "next/link";
import type { NoteMeta } from "@/lib/revue";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { ChevronRight } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";

export default function RevueIndex({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();

  return (
    <section>
      <BlurFade delay={0.04}>
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">
          {t(ui.revue.title)}{" "}
          <span className="ml-1 rounded-md border bg-card px-2 py-1 text-sm font-normal text-muted-foreground">
            {notes.length} {notes.length > 1 ? t(ui.revue.notes) : t(ui.revue.note)}
          </span>
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">{t(ui.revue.about)}</p>
      </BlurFade>

      <div className="flex flex-col gap-5">
        {notes.map((n, i) => (
          <BlurFade key={n.slug} delay={0.08 + i * 0.05}>
            <Link href={`/revue/${n.slug}`} className="group flex items-start gap-x-2">
              <span className="mt-[5px] font-mono text-xs font-medium tabular-nums">{String(i + 1).padStart(2, "0")}.</span>
              <div className="flex flex-1 flex-col gap-y-2">
                <p className="text-lg font-medium tracking-tight">
                  {n.titre}
                  <ChevronRight
                    className="ml-1 inline-block size-4 -translate-x-2 stroke-3 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden
                  />
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">{n.resume}</p>
                <p className="text-xs text-muted-foreground">
                  {n.dateLabel}, {n.minutes} {t(ui.revue.minutes)}
                  {lang === "en" ? " (in French)" : ""}
                </p>
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
