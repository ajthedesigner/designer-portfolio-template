import { Archivo, Familjen_Grotesk, IBM_Plex_Mono } from "next/font/google";

/* Archivo's width axis gives the condensed display caps (set with font-stretch in CSS); Familjen Grotesk for
   reading and IBM Plex Mono for small labels. SIL Open Font License. */
export const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--f-display",
});

export const sans = Familjen_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--f-sans",
});

export const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--f-mono",
  preload: false,
});
