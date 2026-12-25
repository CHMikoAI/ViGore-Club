import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site } from "@/content/site";
import { fontClassNames } from "@/lib/fonts";
import "./globals.css";

/**
 * Titel, Suchmaschine und die Vorschau beim Teilen.
 *
 * Hier steht nur, was für alle Seiten gilt. Titel und Beschreibung der
 * Vorschau fehlen mit Absicht: Next.js übernimmt sie von der jeweiligen Seite.
 * Das "./" bei url und canonical löst sich zur Adresse der Seite auf – mit
 * einer festen Adresse gäben sich alle Unterseiten als Startseite aus.
 *
 * Das Vorschaubild ist opengraph-image.jpg in diesem Ordner, sein Alternativ-
 * text opengraph-image.alt.txt. Beides bindet Next.js von selbst ein.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – ${site.tagline}`,
    template: `%s – ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "de_CH",
    siteName: site.name,
    url: "./",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "./" },
  // Google darf unsere Fotos im Suchresultat gross zeigen.
  robots: { "max-image-preview": "large" },
};

export const viewport: Viewport = {
  // Die Farbe des Headers – die Statusleiste auf dem Handy zieht mit.
  themeColor: "#332419",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={fontClassNames}>
      <head>
        {/*
          Ohne JavaScript würde nichts sichtbar, weil die Einblend-Animation
          bei Deckkraft 0 startet. Dann zeigen wir alles sofort und ohne
          Bewegung – die Seite bleibt vollständig lesbar.
        */}
        <noscript>
          <style>{`.reveal,.reveal-image{opacity:1!important;transform:none!important;clip-path:none!important}.reveal-image img{transform:none!important}.hairline{transform:scaleX(1)!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream"
        >
          Zum Inhalt springen
        </a>

        <SiteHeader />
        <main id="inhalt" className="page-in">
          {children}
        </main>
        <SiteFooter />

        {/* Vercel Web Analytics zählt Seitenaufrufe, Speed Insights misst die
            Ladezeiten echter Besuche. Beides ohne Cookies und ohne Profile,
            beides läuft nur auf Vercel – lokal bleiben sie stumm. Erwähnt in
            der Datenschutzerklärung unter „Webanalyse". */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
