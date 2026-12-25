import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Analytics } from "@vercel/analytics/next";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import "./globals.css";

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
    <html lang="fr" className={GeistSans.variable}>
      <body className="relative min-h-screen bg-background font-sans antialiased">
        <Providers>
          <a
            href="#contenu"
            className="absolute left-2 top-2 z-50 -translate-y-24 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground focus-visible:translate-y-0"
          >
            Aller au contenu
          </a>
          <div aria-hidden className="absolute inset-x-0 top-0 z-0 h-[100px] overflow-hidden print:hidden">
            <FlickeringGrid
              className="h-full w-full"
              squareSize={2}
              gridGap={2}
              style={{
                maskImage: "linear-gradient(to bottom, black, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
              }}
            />
          </div>
          <div className="relative z-10 mx-auto max-w-2xl px-6 pb-28 pt-12 sm:pt-24 print:max-w-none print:p-0">
            <main id="contenu">{children}</main>
            <SiteFooter />
          </div>
          <Navbar />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
