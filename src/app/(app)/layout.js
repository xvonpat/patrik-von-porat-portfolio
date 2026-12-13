import localFont from "next/font/local";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlowEffect from "@/components/GlowEffect";
import { LiquidGlassProvider } from "@/components/liquid-glass";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Script from 'next/script';
import { getPayload } from 'payload';
import configPromise from '../../../payload.config.ts';

const unbounded = localFont({
  src: "../../fonts/unbounded-latin-wght-normal.woff2",
  variable: "--font-unbounded",
  weight: "200 900",
  display: "swap",
});

const manrope = localFont({
  src: "../../fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const dmMono = localFont({
  src: [
    {
      path: "../../fonts/dm-mono-latin-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/dm-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/dm-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://vonporat.com'),
  title: "Patrik von Porat | Creative Hub",
  description: "Patrik von Porat is a guitarist, visual artist and systems-minded creator in Sweden. Music, drawing, miniatures, digital tools and process work in one place.",
  alternates: {
    canonical: '/',
  },
  verification: {
    google: 'LpX34lV-qH05p85GS5PZIDg6gvKQyvjm3UaBwsF-hDc',
  },
  openGraph: {
    title: "Patrik von Porat | Creative Hub",
    description: "Patrik von Porat is a guitarist, visual artist and systems-minded creator in Sweden. Music, drawing, miniatures, digital tools and process work in one place.",
    url: 'https://vonporat.com',
    siteName: 'Patrik von Porat',
    images: [
      {
        url: '/images/PvP2.png',
        width: 1200,
        height: 630,
        alt: 'Patrik von Porat - Creative Hub',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Patrik von Porat | Creative Hub",
    description: "Patrik von Porat is a guitarist, visual artist and systems-minded creator in Sweden. Music, drawing, miniatures, digital tools and process work in one place.",
    images: ['/images/PvP2.png'],
  },
  // Favicons and touch icons come from the file conventions (favicon.ico, icon.png, apple-icon.png).
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  themeColor: '#0b0c10',
};

export default async function RootLayout({ children }) {
  let enableLiquidGlass = false;
  try {
    const payload = await getPayload({ config: configPromise });
    const siteSettings = await payload
      .findGlobal({ slug: 'site-settings' })
      .catch(() => null);
    enableLiquidGlass = Boolean(siteSettings?.enableLiquidGlass);
  } catch {
    enableLiquidGlass = false;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Patrik von Porat",
    "url": "https://vonporat.com",
    "image": "https://vonporat.com/images/PvP2.png",
    "sameAs": [
      "https://open.spotify.com/artist/1w5nRV4hbOrPFuYRYuvgnB?si=8IEsYIjORUi6ubXK_daH3g",
      "https://www.youtube.com/@creativeoverdrive",
      "https://realmforged.bandcamp.com/",
      "https://www.instagram.com/patrikvonporat/",
      "https://www.threads.com/@patrikvonporat",
      "https://www.patreon.com/c/realmforgedguild",
      "https://www.linkedin.com/in/patrikvonporat/"
    ],
    "jobTitle": "Guitarist, visual artist and systems-minded creator",
    "knowsAbout": [
      "Symphonic Power Metal",
      "Guitar Orchestration",
      "Graphite Drawing",
      "Generative AI",
      "Lean Six Sigma",
      "DMAIC Workflow Optimization"
    ]
  };

  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${manrope.variable} ${dmMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-obsidian-950 font-sans text-zinc-200">
        <LiquidGlassProvider enabled={enableLiquidGlass}>
        {/* Skip-to-content accessibility link */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-obsidian-900 focus:text-bone focus:border focus:border-accent-purple/50 focus:rounded-md focus:shadow-lg focus:outline-none font-mono text-xs uppercase tracking-wider"
        >
          Skip to content
        </a>

        {/* Background ambient animations */}
        <GlowEffect />
        
        {/* Shared Navbar */}
        <Navbar />
        
        {/* Main interactive content */}
        <main id="main-content" className="flex-grow relative">
          {children}
        </main>
        
        {/* Shared Footer */}
        <Footer />
        </LiquidGlassProvider>
        <Analytics />
        <SpeedInsights />
        
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GKF3NL1Y43"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GKF3NL1Y43');
          `}
        </Script>
      </body>
    </html>
  );
}
