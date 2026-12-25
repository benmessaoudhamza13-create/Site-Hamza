import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

/* Polices auto-hébergées : le site ne dépend d'aucun service externe pour
   s'afficher. Source Serif 4 (titres et lecture), Libre Franklin (interface,
   chiffres). Licences dans src/fonts. */
const sourceSerif = localFont({
  variable: "--font-source-serif",
  src: [
    { path: "../fonts/SourceSerif4-Variable.woff2", style: "normal", weight: "200 900" },
    { path: "../fonts/SourceSerif4-Variable-Italic.woff2", style: "italic", weight: "200 900" },
  ],
  display: "swap",
});

const franklin = localFont({
  variable: "--font-franklin",
  src: [{ path: "../fonts/LibreFranklin-Variable.woff2", style: "normal", weight: "100 900" }],
  display: "swap",
});

const description =
  "Hamza Benmessaoud, candidat à la M.Sc. en finance de marché à HEC Montréal et analyste économique au Fonds BNI-HEC Montréal. Projets, parcours et notes macro.";

export const metadata: Metadata = {
  metadataBase: new URL("https://site-hamza.vercel.app"),
  title: {
    default: "Hamza Benmessaoud | Économie appliquée et finance",
    template: "%s | Hamza Benmessaoud",
  },
  description,
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName: "Hamza Benmessaoud",
    title: "Hamza Benmessaoud | Économie appliquée et finance",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza Benmessaoud | Économie appliquée et finance",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${sourceSerif.variable} ${franklin.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <LangProvider>
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2"
          >
            Aller au contenu
          </a>
          <Nav />
          <main id="contenu" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
