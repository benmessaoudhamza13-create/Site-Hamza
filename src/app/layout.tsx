import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { LangProvider } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

/* Open Sans auto-hébergée (licence dans src/fonts), comme le thème Yourfolio. */
const openSans = localFont({
  variable: "--font-open-sans",
  src: [
    { path: "../fonts/OpenSans-Variable.woff2", style: "normal", weight: "300 800" },
    { path: "../fonts/OpenSans-Variable-Italic.woff2", style: "italic", weight: "300 800" },
  ],
  display: "swap",
});

const description =
  "Hamza Benmessaoud, candidat à la M.Sc. en finance de marché à HEC Montréal et analyste économique au Fonds BNI-HEC Montréal. Projets, parcours et notes macro.";

export const metadata: Metadata = {
  metadataBase: new URL("https://site-hamza.vercel.app"),
  title: {
    default: "Hamza Benmessaoud",
    template: "%s | Hamza Benmessaoud",
  },
  description,
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName: "Hamza Benmessaoud",
    title: "Hamza Benmessaoud",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza Benmessaoud",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={openSans.variable}>
      <body className="flex min-h-screen flex-col">
        <LangProvider>
          <SiteHeader />
          <main id="contenu" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
