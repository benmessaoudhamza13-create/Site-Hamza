import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projets } from "@/data/projets";
import ProjetView from "./ProjetView";

export function generateStaticParams() {
  return projets.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projets.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.titre.fr, description: p.description.fr };
}

export default async function ProjetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projets.findIndex((p) => p.slug === slug);
  if (index === -1) return notFound();
  const next = projets[(index + 1) % projets.length];
  return <ProjetView slug={slug} nextSlug={next.slug} />;
}
