"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, TrendingUp } from "lucide-react";
import { experience, formation, type Poste } from "@/data/cv";
import { projets } from "@/data/projets";
import type { NoteMeta } from "@/lib/revue";
import { BUILD_DATE, statusOf, useToday } from "@/lib/dates";
import { useLang, useT, type Lang } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { ArrowTitle, HoverPanel, LangToggle, LinkedInIcon, Tags, cardClass } from "@/components/kit";

const SECTIONS = ["apropos", "experience", "formation", "projets", "revue"] as const;
type SectionId = (typeof SECTIONS)[number];

const FEATURED = ["modele-factoriel-devises", "cad-usd-determinants", "gamestop-robinhood", "dollarama-esg"];
const featured = FEATURED.map((slug) => projets.find((p) => p.slug === slug)!).filter(Boolean);

const EMAIL = "hamza.ben-messaoud@hec.ca";

/** Section dont le haut a dépassé le tiers supérieur de l'écran. */
function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("apropos");
  useEffect(() => {
    const onScroll = () => {
      let current: SectionId = "apropos";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = SECTIONS[SECTIONS.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">{children}</h2>
    </div>
  );
}

const A = "font-medium text-slate-200 hover:text-teal-300 focus-visible:text-teal-300";

function About({ lang, today }: { lang: Lang; today: string }) {
  const bnc = statusOf("2027-01-05", "2027-04-30", today);
  const cfa = statusOf("2026-11-19", "2027-02-24", today);

  if (lang === "en") {
    return (
      <>
        <p className="mb-4">
          I’m an M.Sc. candidate in Market Finance at HEC Montréal, after a B.B.A. in finance and applied economics. What
          interests me most is building a thesis on tangible assets, such as commodities, energy, infrastructure and rates,
          within a global macro framework, and then defending it.
        </p>
        <p className="mb-4">
          Right now, I’m an economic analyst at the <span className="font-medium text-slate-200">Fonds BNI-HEC Montréal</span>,
          where I cover the United States for a real multi-asset portfolio. I’m also working on a supervised project on{" "}
          <Link className={A} href="/projets#marches-predictifs-macro">
            prediction markets
          </Link>{" "}
          with Prof. Anthony Sanford
          {cfa === "past" ? "." : (
            <>
              , and I’m representing HEC at the{" "}
              <Link className={A} href="/projets#cfa-research-challenge">
                CFA Institute Research Challenge
              </Link>
              .
            </>
          )}
          {bnc === "upcoming" ? " In January, I start an internship in capital markets and treasury risk management at National Bank." : null}
          {bnc === "current" ? " This winter, I’m also an intern in capital markets and treasury risk management at National Bank." : null}
          {" "}In November 2026, my team reached the final of the Montreal Investment Banking Showcase.
        </p>
        <p className="mb-4">
          I also write{" "}
          <a className={A} href="#revue">
            macro notes
          </a>
          , one idea at a time. Outside class, I organized a charity auction for the CHU Sainte-Justine that raised $38,000, I
          volunteer in food distribution, and I race triathlons, Hyrox and Spartan Races. I speak French, Arabic, English and
          Spanish.
        </p>
        <p>
          Up for a coffee chat?{" "}
          <a className={A} href={`mailto:${EMAIL}`}>
            Write to me
          </a>
          .
        </p>
      </>
    );
  }

  return (
    <>
      <p className="mb-4">
        Je suis candidat à la M.Sc. en finance de marché à HEC Montréal, après un B.A.A. en finance et en économie appliquée.
        Ce qui m’intéresse le plus&#8239;: bâtir une thèse sur des actifs tangibles, comme les matières premières, l’énergie,
        les infrastructures et les taux, dans un cadre macro global, puis la défendre.
      </p>
      <p className="mb-4">
        En ce moment, je suis analyste économique au <span className="font-medium text-slate-200">Fonds BNI-HEC Montréal</span>,
        où je couvre la zone américaine pour un portefeuille multi-actifs réel. Je mène aussi un projet supervisé sur les{" "}
        <Link className={A} href="/projets#marches-predictifs-macro">
          marchés prédictifs
        </Link>{" "}
        avec le prof. Anthony Sanford
        {cfa === "past" ? "." : (
          <>
            , et je représente HEC au{" "}
            <Link className={A} href="/projets#cfa-research-challenge">
              CFA Institute Research Challenge
            </Link>
            .
          </>
        )}
        {bnc === "upcoming" ? " En janvier, je commence un stage en gestion des risques Marché des capitaux et Trésorerie à la Banque Nationale." : null}
        {bnc === "current" ? " Cet hiver, je suis aussi stagiaire en gestion des risques Marché des capitaux et Trésorerie à la Banque Nationale." : null}
        {" "}En novembre 2026, mon équipe s’est rendue en finale du Montreal Investment Banking Showcase.
      </p>
      <p className="mb-4">
        J’écris aussi des{" "}
        <a className={A} href="#revue">
          notes macro
        </a>
        , une idée à la fois. En dehors des cours, j’ai organisé un encan caritatif pour le CHU Sainte-Justine, qui a amassé
        38&#8239;000&#8239;$, je fais du bénévolat en distribution alimentaire, et je fais du triathlon, de l’Hyrox et des
        Spartan Race. Je parle français, arabe, anglais et espagnol.
      </p>
      <p>
        Un coffee chat&#8239;?{" "}
        <a className={A} href={`mailto:${EMAIL}`}>
          Écrivez-moi
        </a>
        .
      </p>
    </>
  );
}

function PosteItem({ p, today }: { p: Poste; today: string }) {
  const t = useT();
  const status = statusOf(p.start, p.end, today);
  return (
    <li className="mb-12">
      <div className={cardClass}>
        <HoverPanel />
        <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
          {t(p.periode)}
          {status === "upcoming" || (status === "current" && p.end) ? (
            <span className="mt-1 block normal-case tracking-normal text-teal-300">{t(ui.status[status])}</span>
          ) : null}
        </header>
        <div className="z-10 sm:col-span-6">
          <h3 className="font-medium leading-snug text-slate-200">
            {t(p.titre)} · <span className="inline-block">{t(p.org)}</span>
          </h3>
          <p className="mt-2 text-sm leading-normal">{t(p.resume)}</p>
          <Tags items={t(p.tags)} label={t(ui.archive.methods)} />
        </div>
      </div>
    </li>
  );
}

export default function HomeView({ notes }: { notes: NoteMeta[] }) {
  const t = useT();
  const { lang } = useLang();
  const today = useToday();
  const active = useActiveSection();

  const updated = new Intl.DateTimeFormat(lang === "fr" ? "fr-CA" : "en-CA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
    .format(new Date(`${BUILD_DATE}T12:00:00Z`))
    .replace(/^1 /, "1er ");

  const navLabel: Record<SectionId, string> = {
    apropos: t(ui.nav.apropos),
    experience: t(ui.nav.experience),
    formation: t(ui.nav.formation),
    projets: t(ui.nav.projets),
    revue: t(ui.nav.revue),
  };

  const iconLink = "block text-slate-400 transition-colors hover:text-slate-200 focus-visible:text-slate-200";

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <a
        href="#content"
        className="absolute left-0 top-0 z-50 block -translate-x-full rounded bg-teal-300 px-4 py-3 text-sm font-bold uppercase tracking-widest text-slate-900 focus-visible:translate-x-0"
      >
        {t(ui.site.skip)}
      </a>

      <div className="lg:flex lg:justify-between lg:gap-4">
        {/* Colonne fixe : identité, navigation, liens */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
              <Link href="/">Hamza Benmessaoud</Link>
            </h1>
            <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">{t(ui.site.role)}</h2>
            <p className="mt-4 max-w-xs leading-normal">{t(ui.site.pitch)}</p>

            <nav className="hidden lg:block" aria-label={t(ui.nav.label)}>
              <ul className="mt-16 w-max">
                {SECTIONS.map((id) => {
                  const on = active === id;
                  return (
                    <li key={id}>
                      <a className="group flex items-center py-3" href={`#${id}`} aria-current={on ? "true" : undefined}>
                        <span
                          className={`mr-4 h-px transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none ${
                            on ? "w-16 bg-slate-200" : "w-8 bg-slate-600"
                          }`}
                        />
                        <span
                          className={`text-xs font-bold uppercase tracking-widest group-hover:text-slate-200 group-focus-visible:text-slate-200 ${
                            on ? "text-slate-200" : "text-slate-500"
                          }`}
                        >
                          {navLabel[id]}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Liens">
            <li>
              <a className={iconLink} href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noreferrer noopener" title="LinkedIn">
                <span className="sr-only">{t(ui.social.linkedin)}</span>
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a className={iconLink} href={`mailto:${EMAIL}`} title={EMAIL}>
                <span className="sr-only">{t(ui.social.email)}</span>
                <Mail aria-hidden className="h-6 w-6" strokeWidth={1.75} />
              </a>
            </li>
            <li>
              <a className={iconLink} href="tel:+14386301061" title="438 630-1061">
                <span className="sr-only">{t(ui.social.phone)}, 438 630-1061</span>
                <Phone aria-hidden className="h-6 w-6" strokeWidth={1.75} />
              </a>
            </li>
            <li className="ml-2 border-l border-slate-700 pl-5">
              <LangToggle />
            </li>
          </ul>
        </header>

        <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
          <section id="apropos" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label={navLabel.apropos}>
            <SectionHeading>{navLabel.apropos}</SectionHeading>
            <About lang={lang} today={today} />
          </section>

          <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label={navLabel.experience}>
            <SectionHeading>{navLabel.experience}</SectionHeading>
            <ol className="group/list">
              {experience.map((p) => (
                <PosteItem key={p.id} p={p} today={today} />
              ))}
            </ol>
            <div className="mt-12">
              <a
                className="group/link inline-flex items-baseline text-base font-semibold leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                href={`/documents/Hamza_CV_${lang.toUpperCase()}.pdf`}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${t(ui.cv)} (${t(ui.cvHint)})`}
              >
                <span>
                  {t(ui.cv)}
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={2}
                    className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </a>
            </div>
          </section>

          <section id="formation" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label={navLabel.formation}>
            <SectionHeading>{navLabel.formation}</SectionHeading>
            <ol className="group/list">
              {formation.map((p) => (
                <PosteItem key={p.id} p={p} today={today} />
              ))}
            </ol>
          </section>

          <section id="projets" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label={navLabel.projets}>
            <SectionHeading>{navLabel.projets}</SectionHeading>
            <ul className="group/list">
              {featured.map((p) => (
                <li key={p.slug} className="mb-12">
                  <div className={`${cardClass} gap-4`}>
                    <HoverPanel />
                    <div className="z-10 sm:order-2 sm:col-span-6">
                      <h3>
                        <ArrowTitle href={p.document!} external ariaLabel={`${t(p.titre)} (PDF ${t(ui.newTab)})`}>
                          {t(p.titre)}
                        </ArrowTitle>
                      </h3>
                      <p className="mt-2 text-sm leading-normal">{t(p.description)}</p>
                      <p className="mt-2 flex items-start gap-1.5 text-sm font-medium leading-snug text-slate-300">
                        <TrendingUp aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" strokeWidth={2} />
                        {t(p.resultat)}
                      </p>
                      <Tags items={t(p.methodes)} label={t(ui.archive.methods)} />
                    </div>
                    {/* Première page du document */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.vignette}
                      alt=""
                      loading="lazy"
                      width={200}
                      height={125}
                      className="z-10 aspect-[16/10] w-full max-w-[200px] rounded border-2 border-slate-200/10 bg-white object-cover object-top transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
                    />
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <ArrowTitle href="/projets" cover={false}>
                {t(ui.allProjects)}
              </ArrowTitle>
            </div>
          </section>

          <section id="revue" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label={navLabel.revue}>
            <SectionHeading>{navLabel.revue}</SectionHeading>
            <ul className="group/list">
              {notes.slice(0, 4).map((n) => (
                <li key={n.slug} className="mb-12">
                  <div className="group relative grid grid-cols-8 gap-4 transition-all sm:items-center sm:gap-8 md:gap-4 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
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
                        {lang === "en" ? <span className="ml-2 font-normal text-slate-500">{t(ui.frenchOnly)}</span> : null}
                      </p>
                      <h3 className="-mt-1">
                        <ArrowTitle href={`/revue/${n.slug}`}>{n.titre}</ArrowTitle>
                      </h3>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            {notes.length > 1 ? (
              <div className="mt-12">
                <ArrowTitle href="/revue" cover={false}>
                  {t(ui.allNotes)}
                </ArrowTitle>
              </div>
            ) : null}
          </section>

          <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
            <p>
              {t(ui.footer.before)}
              <a
                className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300"
                href="https://brittanychiang.com"
                target="_blank"
                rel="noreferrer noopener"
              >
                Brittany Chiang
              </a>
              {t(ui.footer.after)}
            </p>
            <p className="mt-2">
              {t(ui.footer.updated)} {updated}.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
