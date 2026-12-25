import type { NextConfig } from "next";

// Date de construction (heure de Montréal), affichée en pied de page et
// utilisée comme « aujourd'hui » avant que le navigateur prenne le relais.
const buildDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BUILD_DATE: buildDate,
  },
  async redirects() {
    // L'ancienne section /macro est remplacée par /revue.
    return [
      { source: "/macro", destination: "/revue", permanent: true },
      { source: "/macro/:slug", destination: "/revue/:slug", permanent: true },
      // À propos et Contact sont maintenant des sections de l’accueil.
      { source: "/apropos", destination: "/#a-propos", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      // Les anciens CV en PDF (septembre 2026) mènent maintenant à la page CV.
      { source: "/documents/Hamza_CV_FR.pdf", destination: "/cv", permanent: false },
      { source: "/documents/Hamza_CV_EN.pdf", destination: "/cv", permanent: false },
    ];
  },
};

export default nextConfig;
