/** The work cards on the home page. Placeholder projects: replace them with your own. */
import assets from "@/data/sample-assets.json";

export type ProjectSlug = "sample-project" | "second-project" | "third-project";

export type Project = {
  slug: ProjectSlug;
  number: string;
  title: string;
  category: string;
  description: string;
  status: string;
  state: "implemented" | "in-development" | "proposed" | "source-verification" | "overview-only";
  visual:
    | { kind: "image"; src: string; alt: string; width: number; height: number; caption?: string }
    | { kind: "placeholder"; treatment: "type" | "grid"; label: string };
  notes: readonly string[];
  /** Set only when a case study exists at this route (see src/app/work/sample-project for the template). */
  caseStudyHref?: `/work/${string}`;
};

export const projects: readonly Project[] = [
  {
    slug: "sample-project",
    number: "01",
    title: "Sample Project",
    category: "Enterprise UX · Workflow Automation",
    description: "One sentence on what the product does and the problem your design solved.",
    status: "Shipped · Lead product designer",
    state: "implemented",
    caseStudyHref: "/work/sample-project",
    visual: { kind: "image", ...assets.dashboard, alt: "Placeholder dashboard for the sample project." },
    notes: ["Replace with a short note about your role."],
  },
  {
    slug: "second-project",
    number: "02",
    title: "Second Project",
    category: "Enterprise UX · Data-rich Tables",
    description: "Describe the second project in one or two plain sentences.",
    status: "Implemented · Sole product designer",
    state: "implemented",
    visual: { kind: "image", ...assets.table, alt: "Placeholder table screen for the second project." },
    notes: ["Add a caseStudyHref once this project has its own case study page."],
  },
  {
    slug: "third-project",
    number: "03",
    title: "Third Project",
    category: "AI Product Design · Independent Build",
    description: "Describe the third project in one or two plain sentences.",
    status: "Interactive prototype · Design and build",
    state: "in-development",
    visual: { kind: "image", ...assets.detail, alt: "Placeholder detail screen for the third project." },
    notes: ["Add a caseStudyHref once this project has its own case study page."],
  },
];

/** The last card in the work rail. Point it at another case study or a concept piece. */
export const moreWork = {
  title: "Case study template",
  description: "A complete case-study page with chapters, figures and a screen viewer, ready to copy for each project.",
  href: "/work/sample-project",
  image: assets.cover,
} as const;
