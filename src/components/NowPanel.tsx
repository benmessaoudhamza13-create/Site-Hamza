"use client";

import Link from "next/link";
import { parcours } from "@/data/parcours";
import { statusOf, useToday } from "@/lib/dates";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

/**
 * « En ce moment » : ce qui est en cours ou commence bientôt. Les lignes
 * apparaissent et disparaissent toutes seules selon la date du jour.
 */
export default function NowPanel() {
  const t = useT();
  const today = useToday();

  const rows = parcours
    .filter((e) => e.maintenant)
    .map((e) => ({ e, status: statusOf(e.start, e.end, today) }))
    .filter((r) => r.status !== "past")
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === "current" ? -1 : 1;
      return (a.e.maintenant ?? 0) - (b.e.maintenant ?? 0);
    });

  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="maintenant" className="border-t-2 border-ink">
      <h2 id="maintenant" className="section-label pt-3">
        {t(ui.now.title)}
      </h2>
      <ul className="mt-2">
        {rows.map(({ e, status }) => {
          const body = (
            <>
              <span
                className={`meta pt-[0.2rem] font-medium ${status === "current" ? "text-green" : "text-ochre"}`}
              >
                {t(ui.status[status])}
              </span>
              <span>
                <span className="index-title serif block text-[1.0625rem] font-[560] leading-snug">{t(e.titre)}</span>
                <span className="small mt-0.5 block">
                  {t(e.org)}. {t(e.dateLabel)}
                </span>
              </span>
            </>
          );
          const cls = "grid grid-cols-[5rem_1fr] gap-x-4 py-3";
          return (
            <li key={e.id} className="border-b border-rule">
              {e.lien ? (
                <Link href={e.lien} className={`${cls} index-row -mx-2 px-2`}>
                  {body}
                </Link>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
