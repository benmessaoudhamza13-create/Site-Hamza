import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { LangProvider } from "@/lib/i18n";
import Spotlight from "@/components/Spotlight";
import "./globals.css";

/* Inter auto-hébergée (licence dans src/fonts). */
const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "../fonts/Inter-Variable.woff2", style: "normal", weight: "100 900" },
    { path: "../fonts/Inter-Variable-Italic.woff2", style: "italic", weight: "100 900" },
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

export const viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} scroll-pt-24`}>
      <body className="bg-slate-900 font-sans leading-relaxed text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900">
        <LangProvider>
          <div className="group/spotlight relative">
            <Spotlight />
            {children}
          </div>
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
