import Skyline from "@/components/Skyline";
import { WRAP } from "@/lib/layout";

/**
 * Bandeau gris d'en-tête de page : grande phrase en gras et, en option, la
 * skyline de Montréal en gris pâle au bas du bandeau (l'équivalent de la
 * photo de paysage du thème Yourfolio).
 */
export function Hero({
  children,
  skyline = false,
  size = "xl",
}: {
  children: React.ReactNode;
  skyline?: boolean;
  size?: "xl" | "lg";
}) {
  return (
    <section className="relative overflow-hidden bg-hero">
      <div className={`${WRAP} relative`}>
        {skyline ? (
          <Skyline className="pointer-events-none absolute bottom-0 left-5 right-5 w-[calc(100%-2.5rem)] text-[#c4c4c4] sm:left-8 sm:right-8 sm:w-[calc(100%-4rem)]" />
        ) : null}
        <h1
          className={`relative max-w-[1000px] break-words font-bold leading-[1.15] tracking-[-0.01em] text-ink ${
            size === "xl"
              ? "py-16 text-[2rem] sm:py-24 sm:text-[2.875rem] md:text-[3.25rem]"
              : "py-14 text-[1.75rem] sm:py-20 sm:text-[2.5rem] md:text-[2.875rem]"
          } ${skyline ? (size === "xl" ? "pb-24 sm:pb-48 md:pb-56" : "pb-20 sm:pb-40 md:pb-48") : ""}`}
        >
          {children}
        </h1>
      </div>
    </section>
  );
}

/** Rangée « libellé à gauche, texte à droite » (les « text groups » de Yourfolio). */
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
      <div className="grid gap-x-10 gap-y-3 md:grid-cols-[42%_1fr]">
        <h2 className="row-label">{label}</h2>
        <div className="row-text">{children}</div>
      </div>
    </div>
  );
}

/** Pile de rangées avec l'espacement du thème. */
export function Rows({ children }: { children: React.ReactNode }) {
  return <div className={`${WRAP} flex flex-col gap-14 pt-14 md:gap-16 md:pt-20`}>{children}</div>;
}
