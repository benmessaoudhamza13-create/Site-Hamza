"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Entree } from "@/data/cv";
import { statusOf, useToday } from "@/lib/dates";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

/** Pastille de titre entre deux filets, puis titre et texte centrés (sections du modèle). */
export function SectionPill({ pill, title, lead }: { pill: string; title: string; lead?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-y-4">
      <div className="flex w-full items-center">
        <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <span className="pill z-10">{pill}</span>
        <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      <div className="flex flex-col items-center justify-center gap-y-3">
        <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">{title}</h2>
        {lead ? <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed">{lead}</p> : null}
      </div>
    </div>
  );
}

/** Pastille ronde avec un sigle, à la place des logos d’entreprise du modèle. */
export function Sigle({ text, className }: { text: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-10 flex-none items-center justify-center rounded-full border bg-background text-[0.6875rem] font-semibold tracking-tight text-foreground shadow ring-2 ring-border md:size-11",
        className,
      )}
    >
      {text}
    </span>
  );
}

function Statut({ debut, fin }: { debut?: string; fin?: string }) {
  const t = useT();
  const today = useToday();
  if (!debut) return null;
  const s = statusOf(debut, fin ?? null, today);
  if (s === "past") return null;
  return (
    <span
      className={cn(
        "rounded-md border px-1.5 py-0.5 text-[0.6875rem] font-medium leading-none",
        s === "current" ? "border-accent/30 bg-tint text-accent" : "text-muted-foreground",
      )}
    >
      {t(ui.status[s])}
    </span>
  );
}

/** Expérience : chaque poste s’ouvre pour montrer le détail (accordéon du modèle). */
export function WorkAccordion({ items }: { items: Entree[] }) {
  const t = useT();
  const { lang } = useLang();
  return (
    <Accordion type="single" collapsible className="grid w-full gap-6">
      {items.map((e) => {
        const points = e.points?.[lang] ?? [];
        return (
          <AccordionItem key={e.titre.fr} value={e.titre.fr} className="grid w-full gap-2 border-b-0">
            <AccordionTrigger
              disabled={!points.length}
              className="group cursor-pointer rounded-none p-0 hover:no-underline disabled:cursor-default disabled:opacity-100 [&>svg]:hidden"
            >
              <div className="flex w-full items-center justify-between gap-x-3 text-left">
                <div className="flex min-w-0 flex-1 items-center gap-x-3">
                  <Sigle text={e.sigle ?? ""} />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2 font-semibold leading-tight">
                      {t(e.lieu)}
                      {points.length ? (
                        <span className="relative inline-flex h-3.5 w-3.5 items-center">
                          <ChevronRight className="absolute h-3.5 w-3.5 shrink-0 translate-x-0 stroke-2 text-muted-foreground opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100 group-data-[state=open]:translate-x-0 group-data-[state=open]:opacity-0" />
                          <ChevronDown className="absolute h-3.5 w-3.5 shrink-0 rotate-0 stroke-2 text-muted-foreground opacity-0 transition-all duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:opacity-100" />
                        </span>
                      ) : null}
                    </div>
                    <div className="text-sm font-normal text-muted-foreground">{t(e.titre)}</div>
                  </div>
                </div>
                <div className="flex flex-none flex-col items-end gap-1 text-right text-xs tabular-nums text-muted-foreground">
                  <span>{t(e.periode)}</span>
                  <Statut debut={e.debut} fin={e.fin} />
                </div>
              </div>
            </AccordionTrigger>
            {points.length ? (
              <AccordionContent className="ml-13 p-0 text-xs text-muted-foreground sm:ml-14 sm:text-sm">
                <ul className="space-y-1.5">
                  {points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </AccordionContent>
            ) : null}
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
