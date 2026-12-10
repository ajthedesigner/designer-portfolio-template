/** Site-wide settings. Replace the placeholder details with your own. */
export const siteConfig = {
  name: "Jordan Lee",
  title: "Jordan Lee — Product Designer",
  description:
    "Jordan Lee designs enterprise tools, B2B SaaS and AI-assisted products. Selected work, process and a full case study.",
  linkedin: "https://www.linkedin.com/in/your-profile",
  location: "Your City, Country",
  email: null as string | null,
  /** Put a PDF in public/resume/ and point to it here to show a "Download PDF" button on the résumé page. */
  resumePdf: null as string | null,
  copyrightYear: new Date().getFullYear(),
  /**
   * Colour palette. "fern" is the light look (warm paper, green accent, liquid glass over a soft light field);
   * "ember" (near-black, orange accent) and "vapor" (violet-black, hot pink) are the dark editorial looks;
   * "classic", "forest" and "midnight" are earlier light-and-dark versions.
   */
  palette: "fern" as "fern" | "ember" | "vapor" | "classic" | "forest" | "midnight",
};

export const sectionLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
