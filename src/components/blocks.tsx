import Skyline from "@/components/Skyline";
import { WRAP } from "@/lib/layout";

/**
 * Bandeau gris d'en-tête de page : le titre, une phrase qui dit ce qu'on
 * trouve sur la page, et en option des boutons ou un encadré à droite.
 */
export function Hero({
  title,
  lead,
  actions,
  aside,
  skyline = false,
  compact = false,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  skyline?: boolean;
  /** Titre plus petit, pour les titres longs (pages de projets). */
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div
        className={`${WRAP} relative grid gap-10 pb-14 pt-10 sm:pt-14 md:pb-16 ${aside ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end" : ""} ${skyline ? "pb-28! sm:pb-40! md:pb-48!" : ""}`}
      >
        {skyline ? (
          <Skyline className="pointer-events-none absolute bottom-0 left-5 right-5 w-[calc(100%-2.5rem)] text-[#b9b9b9] sm:left-8 sm:right-8 sm:w-[calc(100%-4rem)]" />
        ) : null}
        <div className="relative min-w-0">
          <h1
            className={`max-w-[22ch] break-words font-bold leading-[1.08] tracking-[-0.015em] text-ink ${compact ? "max-w-[30ch] text-[1.75rem] sm:text-[2.25rem] md:text-[2.625rem]" : "text-[2.25rem] sm:text-[3rem] md:text-[3.5rem]"}`}
          >
            {title}
          </h1>
          {lead ? (
            <div className="mt-5 max-w-[42rem] text-[1.125rem] leading-relaxed text-body md:text-[1.25rem]">{lead}</div>
          ) : null}
          {actions ? <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">{actions}</div> : null}
        </div>
        {aside ? <div className="relative min-w-0">{aside}</div> : null}
      </div>
    </section>
  );
}

/** Rangée « intitulé à gauche, texte à droite ». */
export function Row({
  label,
  children,
  id,
  line = false,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
  id?: string;
  line?: boolean;
}) {
  return (
    <div id={id} className={`scroll-mt-28 ${line ? "border-t border-line pt-12" : ""}`}>
      <div className="grid gap-x-12 gap-y-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
        <h2 className="row-label">{label}</h2>
        <div className="row-text">{children}</div>
      </div>
    </div>
  );
}

/** Pile de rangées. */
export function Rows({ children }: { children: React.ReactNode }) {
  return <div className={`${WRAP} flex flex-col gap-14 pb-20 pt-14 md:gap-16 md:pb-28 md:pt-20`}>{children}</div>;
}

/** Bande pleine largeur avec titre de section et lien à droite. */
export function Band({
  title,
  more,
  tone = "white",
  children,
}: {
  title: React.ReactNode;
  more?: React.ReactNode;
  tone?: "white" | "grey" | "blue";
  children: React.ReactNode;
}) {
  const bg = tone === "grey" ? "bg-hero" : tone === "blue" ? "bg-accent text-white" : "bg-white";
  return (
    <section className={bg}>
      <div className={`${WRAP} py-14 md:py-20`}>
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 md:mb-10">
          <h2 className={`text-[1.75rem] font-bold leading-tight tracking-[-0.01em] md:text-[2.125rem] ${tone === "blue" ? "text-white" : "text-ink"}`}>
            {title}
          </h2>
          {more}
        </div>
        {children}
      </div>
    </section>
  );
}
