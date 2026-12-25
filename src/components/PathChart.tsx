"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { parcours, type Etape, type Groupe } from "@/data/parcours";
import { endOf, startOf, statusOf, useToday, type Status } from "@/lib/dates";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

/* Échelle : janvier 2025 à fin juin 2027. */
const SCALE_START = startOf("2025-01");
const SCALE_END = startOf("2027-07");
const pct = (m: number) =>
  Math.max(0, Math.min(100, ((m - SCALE_START) / (SCALE_END - SCALE_START)) * 100));

const GRID = ["2025-01", "2025-07", "2026-01", "2026-07", "2027-01"];
const YEARS = ["2025", "2026", "2027"];
const GROUPS: Groupe[] = ["formation", "experience", "projets"];

const COLS = "md:grid-cols-[minmax(0,19rem)_1fr] lg:grid-cols-[minmax(0,22rem)_1fr]";

function Track({ today, children, className = "" }: { today: string; children?: React.ReactNode; className?: string }) {
  return (
    <span className={`relative block ${className}`} aria-hidden>
      {GRID.filter((g) => Math.abs(pct(startOf(g)) - pct(startOf(today))) > 1.2).map((g) => (
        <span key={g} className="absolute inset-y-0 w-px bg-rule" style={{ left: `${pct(startOf(g))}%` }} />
      ))}
      {children}
      <span className="today-line" style={{ left: `${pct(startOf(today))}%` }} />
    </span>
  );
}

function Mark({ e, status }: { e: Etape; status: Status }) {
  if (e.point && e.start) {
    const mid = (startOf(e.start) + endOf(e.end ?? e.start)) / 2;
    const color = status === "past" ? "var(--past)" : status === "current" ? "var(--green)" : "var(--ochre)";
    return <span className="point" style={{ left: `${pct(mid)}%`, background: color }} />;
  }
  const left = e.start ? pct(startOf(e.start)) : 0;
  const right = e.end ? pct(endOf(e.end)) : 100;
  const cls = [
    "bar",
    status === "past" ? "bar-past" : status === "current" ? "bar-current" : "bar-upcoming",
    e.start ? "" : "bar-open-start",
    e.end ? "" : "bar-open-end",
  ].join(" ");
  return <span className={cls} style={{ left: `${left}%`, width: `${Math.max(right - left, 0.8)}%` }} />;
}

function StatusWord({ status }: { status: Status }) {
  const t = useT();
  if (status === "past") return null;
  return (
    <span className={`meta font-medium ${status === "current" ? "text-green" : "text-ochre"}`}>
      {t(ui.status[status])}
    </span>
  );
}

export default function PathChart() {
  const t = useT();
  const today = useToday();
  const [open, setOpen] = useState<string | null>(null);

  return (
    <figure className="mt-6">
      <figcaption className="sr-only">{t(ui.parcours.chartTitle)}</figcaption>

      {/* Axe des années */}
      <div className={`grid grid-cols-1 gap-x-8 border-b-2 border-ink px-3 pb-2 ${COLS}`}>
        <p className="meta hidden md:block">{t(ui.parcours.chartHint)}</p>
        <span className="relative block h-5" aria-hidden>
          {YEARS.map((y) => (
            <span
              key={y}
              className="meta num absolute top-0 pl-1.5 font-medium text-ink"
              style={{ left: `${pct(startOf(`${y}-01`))}%` }}
            >
              {y}
            </span>
          ))}
        </span>
      </div>

      <ul>
        {GROUPS.map((g) => (
          <li key={g}>
            <div className={`grid grid-cols-1 gap-x-8 border-b border-rule px-3 ${COLS}`}>
              <p className="section-label pb-2 pt-5">{t(ui.parcours.groups[g])}</p>
              <Track today={today} className="hidden md:block" />
            </div>
            <ul>
              {parcours
                .filter((e) => e.groupe === g)
                .map((e) => {
                  const status = statusOf(e.start, e.end, today);
                  const expandable = Boolean(e.details || e.note || e.lien);
                  const isOpen = open === e.id;
                  const panelId = `etape-${e.id}`;

                  const head = (
                    <>
                      <span className="block py-3">
                        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="h3 text-[1.0625rem]">{t(e.titre)}</span>
                          <StatusWord status={status} />
                        </span>
                        <span className="meta mt-0.5 flex items-center gap-1.5">
                          <span>
                            {t(e.org)}. {t(e.dateLabel)}
                          </span>
                          {expandable ? (
                            <ChevronDown
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden
                              className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                            />
                          ) : null}
                        </span>
                      </span>
                      <Track today={today} className="mb-3 h-5 md:mb-0 md:h-auto">
                        <Mark e={e} status={status} />
                      </Track>
                    </>
                  );

                  return (
                    <li key={e.id} className="border-b border-rule">
                      {expandable ? (
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : e.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className={`chart-row grid w-full grid-cols-1 gap-x-8 px-3 text-left ${COLS}`}
                        >
                          {head}
                        </button>
                      ) : (
                        <div className={`grid grid-cols-1 gap-x-8 px-3 ${COLS}`}>{head}</div>
                      )}

                      {expandable && isOpen ? (
                        <div id={panelId} className="opening bg-paper-deep px-3 pb-6 pt-1">
                          <div className="max-w-3xl">
                            {e.details ? (
                              <ul className="dash-list reading space-y-1.5">
                                {t(e.details).map((d, i) => (
                                  <li key={i}>{d}</li>
                                ))}
                              </ul>
                            ) : null}
                            {e.note ? <p className="small mt-3 italic">{t(e.note)}</p> : null}
                            {e.lien ? (
                              <Link href={e.lien} className="link small mt-3 inline-block">
                                {t(ui.parcours.seeProject)}
                              </Link>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
            </ul>
          </li>
        ))}
      </ul>

      {/* Légende et repère du jour */}
      <div className={`grid grid-cols-1 gap-x-8 gap-y-3 px-3 pt-3 ${COLS}`}>
        <p className="meta flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-4 bg-[var(--past)]" aria-hidden />
            {t(ui.status.past)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-4 bg-green" aria-hidden />
            {t(ui.status.current)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="bar-upcoming inline-block h-2.5 w-4" aria-hidden />
            {t(ui.status.upcoming)}
          </span>
        </p>
        <span className="relative block h-5" aria-hidden>
          <span
            className="meta absolute top-0 -translate-x-full whitespace-nowrap pr-1.5 font-medium text-ochre"
            style={{ left: `${pct(startOf(today))}%` }}
          >
            {t(ui.parcours.today)}
          </span>
        </span>
      </div>
    </figure>
  );
}
