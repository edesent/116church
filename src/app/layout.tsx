import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import WelcomePopup from "@/components/WelcomePopup";
import { church, gathering, isDemo, siteUrl } from "@/lib/site";
import "./globals.css";

// Dated things (the next service, events that expire) switch over on their own; re-render hourly.
export const revalidate = 3600;

// Self-hosted (next/font/google can fail the build on Vercel). Re-download with
//   bash scripts/get-font.sh "Anton" 400
const display = localFont({ src: "../fonts/anton-400.woff2", variable: "--font-display", display: "swap" });
const carved = localFont({ src: "../fonts/cinzel-400-700.woff2", variable: "--font-carved", display: "swap" });
const body = localFont({
  src: [
    { path: "../fonts/barlow-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/barlow-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/barlow-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

// "Every other Saturday" starts a sentence in the nav but sits mid-sentence here,
// so drop its first capital without flattening the weekday.
const cadence = gathering.rule.charAt(0).toLowerCase() + gathering.rule.slice(1);
const description = `1:16 Church in ${church.city}, ${church.stateCode} — a call to holiness and a life set apart. Bible Study ${cadence} at 6:00 pm, in person and online. 1 Peter 1:16.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `1:16 Church — Henderson, NC`,
    template: `%s · 1:16 Church`,
  },
  description,
  openGraph: {
    type: "website",
    siteName: church.name,
    title: "1:16 Church — Henderson, NC",
    description,
    images: [{ url: "/photos/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#05070d",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: church.name,
  alternateName: "116 Holiness",
  url: siteUrl,
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: church.city,
    addressRegion: church.stateCode,
    postalCode: church.zip,
    addressCountry: "US",
  },
  sameAs: [church.facebook, church.youtube, church.instagram, church.tiktok].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${carved.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-flame focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <WelcomePopup />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Demo tracking (CRM → Demo Tracking). Remove at go-live. */}
        <script async src="https://www.elijahdesent.com/demo.js" />
      </body>
    </html>
  );
}
