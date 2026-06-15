import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
// Fraunces auto-hébergée (police de titrage) — fichiers fournis par le package,
// aucun appel réseau au build. Définit la famille « Fraunces Variable ».
import "@fontsource-variable/fraunces/index.css";
import "./globals.css";

const siteUrl = "https://www.a2mpartners.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "A2M Partners — Conseil, leadership & technologies de confiance",
    template: "%s · A2M Partners",
  },
  description:
    "A2M Partners accompagne dirigeants et organisations dans leurs décisions les plus stratégiques : conseil & stratégie, leadership, intelligence artificielle, cybersécurité et blockchain.",
  keywords: [
    "cabinet de conseil",
    "conseil en stratégie",
    "leadership",
    "intelligence artificielle",
    "cybersécurité",
    "blockchain",
    "transformation",
  ],
  authors: [{ name: "A2M Partners" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "A2M Partners",
    title: "A2M Partners — Conseil, leadership & technologies de confiance",
    description:
      "Le conseil de direction, augmenté par la technologie de confiance. Conseil & stratégie, leadership, IA, cybersécurité et blockchain.",
  },
  twitter: {
    card: "summary_large_image",
    title: "A2M Partners",
    description:
      "Le conseil de direction, augmenté par la technologie de confiance.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f5ef",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-canvas text-slate antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-charcoal focus:px-4 focus:py-2 focus:text-sm focus:text-canvas"
        >
          Aller au contenu principal
        </a>
        {children}
      </body>
    </html>
  );
}
