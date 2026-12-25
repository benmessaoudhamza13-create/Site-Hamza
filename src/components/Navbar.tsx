"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, FolderKanban, House, Mail, Newspaper } from "lucide-react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { Tooltip, TooltipArrow, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLang, useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/utils";

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

const icone =
  "size-full rounded-3xl bg-background p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground border border-border";

function Bulle({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side="top"
        sideOffset={8}
        className="rounded-xl bg-primary px-4 py-2 text-sm text-primary-foreground shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)]"
      >
        <p>{label}</p>
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}

/** Barre de navigation flottante en bas de l’écran, comme dans le modèle Magic UI. */
export default function Navbar() {
  const t = useT();
  const { lang, setLang } = useLang();
  const pathname = usePathname();

  const pages = [
    { href: "/", label: t(ui.dock.home), Icon: House },
    { href: "/projets", label: t(ui.dock.projets), Icon: FolderKanban },
    { href: "/revue", label: t(ui.dock.revue), Icon: Newspaper },
    { href: "/cv", label: t(ui.dock.cv), Icon: FileText },
  ];
  const actif = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <nav aria-label="Principale" className="pointer-events-none fixed inset-x-0 bottom-4 z-30 print:hidden">
      <Dock className="pointer-events-auto relative mx-auto flex h-14 w-fit gap-1.5 border bg-card/90 p-2 shadow-[0_0_10px_3px] shadow-primary/5 backdrop-blur-3xl sm:gap-2">
        {pages.map(({ href, label, Icon }) => (
          <Bulle key={href} label={label}>
            <Link href={href} aria-label={label} aria-current={actif(href) ? "page" : undefined}>
              <DockIcon className={cn(icone, actif(href) && "bg-muted text-foreground")}>
                <Icon className="size-full" strokeWidth={1.75} aria-hidden />
              </DockIcon>
            </Link>
          </Bulle>
        ))}

        <span aria-hidden className="m-auto h-2/3 w-px bg-border" />

        <Bulle label={t(ui.dock.linkedin)}>
          <a href="https://linkedin.com/in/hamza-benmessaoud" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <DockIcon className={icone}>
              <LinkedInIcon className="size-full" />
            </DockIcon>
          </a>
        </Bulle>
        <Bulle label={t(ui.dock.email)}>
          <a href="mailto:hamza.ben-messaoud@hec.ca" aria-label={t(ui.dock.email)}>
            <DockIcon className={icone}>
              <Mail className="size-full" strokeWidth={1.75} aria-hidden />
            </DockIcon>
          </a>
        </Bulle>

        <span aria-hidden className="m-auto h-2/3 w-px bg-border" />

        <Bulle label={t(ui.dock.lang)}>
          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            aria-label={t(ui.nav.switchTo)}
            lang={lang === "fr" ? "en" : "fr"}
          >
            <DockIcon className={icone}>
              <span className="text-[0.8125rem] font-semibold leading-none">{t(ui.nav.other)}</span>
            </DockIcon>
          </button>
        </Bulle>
      </Dock>
    </nav>
  );
}
