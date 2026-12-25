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
    // Anciennes adresses : /macro devient /revue ; Mon parcours et Contact
    // sont maintenant des sections de l'accueil.
    return [
      { source: "/macro", destination: "/revue", permanent: true },
      { source: "/apropos", destination: "/", permanent: false },
      { source: "/contact", destination: "/", permanent: false },
      { source: "/macro/:slug", destination: "/revue/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
