"use client";

import Link from "next/link";
import { useState } from "react";
import { Award, Check, ChevronRight, Copy, Dumbbell, HeartHandshake, Trophy, Users } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Timeline, TimelineConnectItem, TimelineItem } from "@/components/timeline";
import { SectionPill, Sigle, WorkAccordion } from "@/components/sections";
import ProjectCard from "@/components/ProjectCard";
import { projets } from "@/data/projets";
import { experience, formation, type Entree } from "@/data/cv";
import { competences, implication, type Implication } from "@/data/implication";
import type { NoteMeta } from "@/lib/revue";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";

const D = 0.04;
const EMAIL = "hamza.ben-messaoud@hec.ca";

const FEATURED = ["modele-factoriel-devises", "cad-usd-determinants", "dollarama-esg", "gamestop-robinhood"];
const featured = FEATURED.map((s) => projets.find((p) => p.slug === s)!).filter(Boolean);

/* Formation : le CV, plus deux étapes qu’il ne liste pas. */
const etudes: Entree[] = [
  ...formation,
  {
    titre: { fr: "Échange au B.A.A., avec une bourse de mobilité", en: "B.B.A. exchange, with a mobility scholarship" },
    lieu: { fr: "Tecnológico de Monterrey", en: "Tecnológico de Monterrey" },
    periode: { fr: "", en: "" },
    sigle: "TEC",
  },
  {
    titre: {
      fr: "Année préparatoire complétée, puis un semestre en génie civil, avant de transférer en finance à HEC",
      en: "Completed the preparatory year and one semester of Civil Engineering before transferring to Finance at HEC",
    },
    lieu: { fr: "Polytechnique Montréal", en: "Polytechnique Montréal" },
    periode: { fr: "", en: "" },
    sigle: "PM",
  },
];

const icones: Record<Implication["icone"], React.ComponentType<{ className?: string }>> = {
  trophee: Trophy,
  medaille: Award,
  coeur: HeartHandshake,
  groupe: Users,
  sport: Dumbbell,
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}

export default function HomeView({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();
  const fr = lang === "fr";
  const [latest] = notes;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="flex min-h-dvh flex-col gap-14">
      <section id="hero">
        <div className="flex flex-col justify-between gap-2 gap-y-6 md:flex-row">
          <div className="order-2 flex flex-col gap-3 md:order-1">
            <BlurFadeText
              delay={D}
              className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
              yOffset={8}
              text="Hamza Benmessaoud"
            />
            <BlurFade delay={D * 2}>
              <p className="max-w-[600px] text-muted-foreground md:text-lg lg:text-xl">{t(ui.home.role)}</p>
            </BlurFade>
          </div>
          <BlurFade delay={D} className="order-1 md:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/avatar.jpg"
              alt="Hamza Benmessaoud"
              width={128}
              height={128}
              className="size-24 rounded-full border object-cover shadow-lg ring-4 ring-muted md:size-32"
            />
          </BlurFade>
        </div>
      </section>

      <section id="a-propos" className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={D * 3}>
          <H2>{t(ui.accueil.about)}</H2>
        </BlurFade>
        <BlurFade delay={D * 4}>
          <div className="space-y-3 leading-relaxed text-muted-foreground">
            {fr ? (
              <>
                <p>
                  Je suis candidat à la M.Sc. en finance de marché à HEC Montréal et analyste économique au{" "}
                  <span className="font-medium text-foreground">Fonds BNI-HEC Montréal</span>, où je couvre la zone
                  américaine : je présente mes thèses macro à l’équipe et je participe aux décisions d’allocation d’un
                  portefeuille multi-actifs réel de plus de 8&#8239;M$.
                </p>
                <p>
                  Ce qui m’intéresse : bâtir une thèse d’investissement sur des actifs tangibles, comme les matières
                  premières, l’énergie, les infrastructures et les taux, dans un cadre macro global, puis la défendre. Je
                  tiens aussi une{" "}
                  <Link href="/revue" className="a">
                    revue macro
                  </Link>{" "}
                  sur les banques centrales et les taux.
                </p>
              </>
            ) : (
              <>
                <p>
                  I’m an M.Sc. candidate in Market Finance at HEC Montréal and an economic analyst at the{" "}
                  <span className="font-medium text-foreground">Fonds BNI-HEC Montréal</span>, where I cover the United
                  States: I present my macro theses to the team and take part in allocation decisions for a real
                  multi-asset portfolio of more than $8M.
                </p>
                <p>
                  What interests me: building an investment thesis on real assets, such as commodities, energy,
                  infrastructure and rates, within a global macro framework, then defending it. I also keep a{" "}
                  <Link href="/revue" className="a">
                    macro review
                  </Link>{" "}
                  on central banks and rates.
                </p>
              </>
            )}
          </div>
        </BlurFade>
      </section>

      <section id="experience" className="flex min-h-0 flex-col gap-y-6">
        <BlurFade delay={D * 5}>
          <H2>{t(ui.accueil.experience)}</H2>
        </BlurFade>
        <BlurFade delay={D * 6}>
          <WorkAccordion items={experience} />
        </BlurFade>
      </section>

      <section id="formation" className="flex min-h-0 flex-col gap-y-6">
        <BlurFade delay={D * 7}>
          <H2>{t(ui.accueil.education)}</H2>
        </BlurFade>
        <div className="flex flex-col gap-8">
          {etudes.map((e, i) => (
            <BlurFade key={e.titre.fr} delay={D * 8 + i * 0.05}>
              <div className="flex items-center justify-between gap-x-3">
                <div className="flex min-w-0 flex-1 items-center gap-x-3">
                  <Sigle text={e.sigle ?? ""} />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="font-semibold leading-tight">{t(e.lieu)}</div>
                    <div className="text-sm text-muted-foreground">{t(e.titre)}</div>
                  </div>
                </div>
                {t(e.periode) ? (
                  <div className="flex-none text-right text-xs tabular-nums text-muted-foreground">{t(e.periode)}</div>
                ) : null}
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="competences" className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={D * 9}>
          <H2>{t(ui.accueil.skills)}</H2>
        </BlurFade>
        <div className="flex flex-wrap gap-2">
          {competences[lang].map((c, i) => (
            <BlurFade key={c} delay={D * 10 + i * 0.03}>
              <div className="flex h-8 w-fit items-center rounded-xl border bg-background px-4 ring-2 ring-border/20">
                <span className="text-sm font-medium">{c}</span>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      <section id="projets">
        <BlurFade delay={D * 11}>
          <div className="flex min-h-0 flex-col gap-y-8">
            <SectionPill pill={t(ui.accueil.projectsPill)} title={t(ui.accueil.projectsTitle)} lead={t(ui.projets.about)} />
            <ul className="mx-auto grid max-w-[800px] auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2">
              {featured.map((p, i) => (
                <li key={p.slug} className="h-full">
                  <BlurFade delay={D * 12 + i * 0.05} className="h-full">
                    <ProjectCard p={p} />
                  </BlurFade>
                </li>
              ))}
            </ul>
            <div className="flex justify-center">
              <Link href="/projets" className="btn btn-outline">
                {t(ui.accueil.projectsAll)} ({projets.length})
                <ChevronRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </BlurFade>
      </section>

      <section id="implication" className="overflow-hidden">
        <BlurFade delay={D * 13}>
          <div className="flex w-full min-h-0 flex-col gap-y-8">
            <SectionPill
              pill={t(ui.accueil.involvementPill)}
              title={t(ui.accueil.involvementTitle)}
              lead={t(ui.accueil.involvementLead)}
            />
            <Timeline>
              {implication.map((it) => {
                const Icone = icones[it.icone];
                return (
                  <TimelineItem key={it.titre.fr} className="flex w-full items-start justify-between gap-10">
                    <TimelineConnectItem className="flex items-start justify-center">
                      <span className="z-10 flex size-10 flex-none items-center justify-center rounded-full border bg-card shadow ring-2 ring-border">
                        <Icone className="size-4 text-foreground" aria-hidden />
                      </span>
                    </TimelineConnectItem>
                    <div className="flex min-w-0 flex-1 flex-col justify-start gap-2">
                      {it.quand ? <time className="text-xs text-muted-foreground">{t(it.quand)}</time> : null}
                      <h3 className="font-semibold leading-none">{t(it.titre)}</h3>
                      {it.ou ? <p className="text-sm text-muted-foreground">{t(it.ou)}</p> : null}
                      <p className="text-sm leading-relaxed text-muted-foreground">{t(it.texte)}</p>
                      {it.lien ? (
                        <Link href={it.lien} className="mt-1 w-fit rounded-md bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
                          {t(ui.cv.see)}
                        </Link>
                      ) : null}
                    </div>
                  </TimelineItem>
                );
              })}
            </Timeline>
          </div>
        </BlurFade>
      </section>

      {latest ? (
        <section id="revue">
          <BlurFade delay={D * 14}>
            <div className="flex min-h-0 flex-col gap-y-8">
              <SectionPill pill={t(ui.accueil.revuePill)} title={t(ui.accueil.revueTitle)} lead={t(ui.revue.about)} />
              <Link
                href={`/revue/${latest.slug}`}
                className="group flex flex-col gap-4 rounded-xl border p-6 transition-all duration-200 hover:ring-2 hover:ring-muted sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 flex-col gap-2">
                  <p className="text-xs text-muted-foreground">
                    {latest.dateLabel}
                    {lang === "en" ? ` (${t(ui.revue.frenchOnly)})` : ""}
                  </p>
                  <p className="text-lg font-medium tracking-tight">
                    {latest.titre}
                    <ChevronRight
                      className="ml-1 inline-block size-4 -translate-x-2 stroke-3 text-muted-foreground opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden
                    />
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{latest.resume}</p>
                </div>
                {latest.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={latest.image} alt="" className="w-full rounded-lg border bg-white p-3 sm:w-56" />
                ) : null}
              </Link>
            </div>
          </BlurFade>
        </section>
      ) : null}

      <section id="contact">
        <BlurFade delay={D * 16}>
          <div className="relative rounded-xl border p-8 sm:p-10">
            <span className="pill absolute -top-4 left-1/2 z-10 -translate-x-1/2">{t(ui.accueil.contactPill)}</span>
            <div aria-hidden className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-xl">
              <FlickeringGrid
                className="h-full w-full"
                squareSize={2}
                gridGap={2}
                style={{
                  maskImage: "linear-gradient(to bottom, black, transparent)",
                  WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                }}
              />
            </div>
            <div className="relative flex flex-col items-center gap-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">{t(ui.accueil.contactTitle)}</h2>
              <p className="mx-auto max-w-lg text-balance text-muted-foreground">{t(ui.contact.intro)}</p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                  {t(ui.accueil.write)}
                </a>
                <button type="button" onClick={copy} className="btn btn-outline" aria-live="polite">
                  {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                  {copied ? t(ui.contact.copied) : EMAIL}
                </button>
                <a href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </BlurFade>
      </section>
    </div>
  );
}
