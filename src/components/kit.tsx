"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

/** Pastille de compétence (fond turquoise translucide). */
export function Tags({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul className="mt-2 flex flex-wrap" aria-label={label}>
      {items.map((tag) => (
        <li key={tag} className="mr-1.5 mt-2">
          <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
            {tag}
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Titre de lien avec la petite flèche collée au dernier mot (elle glisse en
 * diagonale au survol). `cover` étend la zone cliquable à toute la carte.
 */
export function ArrowTitle({
  href,
  children,
  external = false,
  cover = true,
  ariaLabel,
}: {
  href: string;
  children: string;
  external?: boolean;
  cover?: boolean;
  ariaLabel?: string;
}) {
  const words = children.split(" ");
  const last = words.pop();
  const cls =
    "group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300";
  const inner = (
    <>
      {cover ? <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" /> : null}
      <span>
        {words.length ? `${words.join(" ")} ` : ""}
        <span className="inline-block">
          {last}
          <ArrowUpRight
            aria-hidden
            strokeWidth={2}
            className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
          />
        </span>
      </span>
    </>
  );
  return external ? (
    <a className={cls} href={href} target="_blank" rel="noreferrer noopener" aria-label={ariaLabel}>
      {inner}
    </a>
  ) : (
    <Link className={cls} href={href} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}

/** Fond qui apparaît derrière une carte survolée (grand écran seulement). */
export function HoverPanel() {
  return (
    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
  );
}

/** Classes d'une carte de liste : les voisines s'estompent au survol. */
export const cardClass =
  "group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!";

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const t = useT();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "fr" ? "en" : "fr")}
      aria-label={t(ui.nav.switchTo)}
      lang={lang === "fr" ? "en" : "fr"}
      className={`text-xs font-bold uppercase tracking-widest text-slate-500 transition-colors hover:text-slate-200 focus-visible:text-slate-200 ${className}`}
    >
      {t(ui.nav.other)}
    </button>
  );
}

/** Lien de retour vers l'accueil, en haut des pages secondaires. */
export function BackLink({ href = "/", label }: { href?: string; label: string }) {
  return (
    <Link href={href} className="group mb-2 inline-flex items-center font-semibold leading-tight text-teal-300">
      <ArrowLeft aria-hidden strokeWidth={2.25} className="mr-1 h-4 w-4 transition-transform group-hover:-translate-x-2 group-focus-visible:-translate-x-2 motion-reduce:transition-none" />
      {label}
    </Link>
  );
}

export function LinkedInIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
