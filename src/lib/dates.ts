"use client";

import { useSyncExternalStore } from "react";

/**
 * Dates du site. Une date s'écrit "AAAA-MM" (au mois près) ou "AAAA-MM-JJ".
 * On la convertit en « mois fractionnaires » pour la placer sur une échelle
 * et pour comparer avec aujourd'hui.
 */

export type Status = "past" | "current" | "upcoming";

/** Date de la dernière construction du site (injectée par next.config.ts). */
export const BUILD_DATE = process.env.NEXT_PUBLIC_BUILD_DATE ?? "2026-12-25";

function parts(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m, d };
}

function daysIn(y: number, m: number) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

/** Début de la période désignée par la date, en mois fractionnaires. */
export function startOf(s: string): number {
  const { y, m, d } = parts(s);
  const base = y * 12 + (m - 1);
  return d ? base + (d - 1) / daysIn(y, m) : base;
}

/** Fin (exclue) de la période désignée par la date. */
export function endOf(s: string): number {
  const { y, m, d } = parts(s);
  const base = y * 12 + (m - 1);
  return d ? base + d / daysIn(y, m) : base + 1;
}

export function statusOf(
  start: string | null,
  end: string | null,
  today: string,
): Status {
  const t = startOf(today);
  if (start && t < startOf(start)) return "upcoming";
  if (end && t >= endOf(end)) return "past";
  return "current";
}

function todayIso() {
  const now = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

const noop = () => () => {};

/**
 * Date du jour côté navigateur. Pendant le rendu serveur et l'hydratation,
 * renvoie la date du build : le HTML initial reste stable, puis la page se
 * met à jour avec la vraie date sans qu'on ait à reconstruire le site.
 */
export function useToday(): string {
  return useSyncExternalStore(noop, todayIso, () => BUILD_DATE);
}
