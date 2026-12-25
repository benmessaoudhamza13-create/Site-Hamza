"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { categories, projets, type Projet } from "@/data/projets";
import { useT } from "@/lib/i18n";
import { ui } from "@/i18n/ui";
import { Hero, Row, Rows } from "@/components/blocks";

const ongoing = projets.filter((p) => p.statut === "En cours");
const done = projets.filter((p) => p.statut !== "En cours");

function Item({ p }: { p: Projet }) {
  const t = useT();
  return (
    <li>
      <Link href={`/projets/${p.slug}`} className="a">
        {t(p.titre)}
      </Link>
      <span className="block">
        {t(p.resultat)}.{" "}
        <span className="text-[#8a8a8a]">
          {t(p.cadre)}
          {p.annee ? `, ${p.annee}` : ""}
        </span>
      </span>
    </li>
  );
}

export default function ProjetsPage() {
  const t = useT();
  const router = useRouter();

  // Anciennes adresses du type /projets#slug : redirige vers la page du projet.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (hash && projets.some((p) => p.slug === hash)) router.replace(`/projets/${hash}`);
  }, [router]);

  return (
    <>
      <Hero size="lg">{t(ui.projets.title)}</Hero>

      <Rows>
        <Row label={t(ui.projets.aboutLabel)}>
          <p>{t(ui.projets.about)}</p>
        </Row>

        {ongoing.length ? (
          <Row label={t(ui.projets.ongoing)} line>
            <ul className="space-y-6">
              {ongoing.map((p) => (
                <Item key={p.slug} p={p} />
              ))}
            </ul>
          </Row>
        ) : null}

        {categories.map((c, i) => {
          const list = done.filter((p) => p.categorie === c);
          if (!list.length) return null;
          return (
            <Row key={c} label={t(ui.cat[c])} line={i === 0}>
              <ul className="space-y-6">
                {list.map((p) => (
                  <Item key={p.slug} p={p} />
                ))}
              </ul>
            </Row>
          );
        })}
      </Rows>
    </>
  );
}
