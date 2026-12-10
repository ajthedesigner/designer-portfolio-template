import type { Metadata, Viewport } from "next";
import { display, mono, sans } from "@/app/fonts";
import { LiquidGlass } from "@/components/LiquidGlass";
import { RouteTransitionSettler } from "@/components/RouteTransition";
import { SmoothScroll } from "@/components/SmoothScroll";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  applicationName: `${siteConfig.name} Portfolio`,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary", title: siteConfig.title, description: siteConfig.description },
};

/* The browser chrome takes the page colour of the active palette (the site has one scheme at a time, not an OS toggle).
   viewport-fit=cover lets the page run under the notch; the header and gutters pad back out with env(safe-area-inset-*). */
const lightPalette = siteConfig.palette === "fern";
export const viewport: Viewport = {
  themeColor: lightPalette ? "#f4f3ee" : "#0a0a0b",
  colorScheme: lightPalette ? "light" : "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} data-palette={siteConfig.palette} data-scroll-behavior="smooth">
      <body><div className="hp-ambient" aria-hidden="true"><div className="hp-ambient__light"><i /><i /><i /><i /><i /></div></div><a className="skip-link" href="#main-content">Skip to content</a>{children}<RouteTransitionSettler /><SmoothScroll /><LiquidGlass /></body>
    </html>
  );
}
