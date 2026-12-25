import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tous les projets", description: "Projets de Hamza Benmessaoud : économétrie des devises, allocation d’actifs, évaluation d’entreprises et économie appliquée." };

export default function ProjetsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
