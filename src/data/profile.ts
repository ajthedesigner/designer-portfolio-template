/** Landing-page content. Everything here is placeholder copy for a fictional designer: replace it with your own. */
import assets from "@/data/sample-assets.json";

export const profile = {
  name: "Jordan Lee",
  /** Shown in two lines in the hero ("Jordan" / "Lee."). */
  nameLines: ["Jordan", "Lee."],
  role: "Product / UX Designer",
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  linkedinLabel: "linkedin.com/in/your-profile",
  location: "Your City, Country",
  /** "note" is an optional, quieter suffix, e.g. { name: "Big Co", note: "(via an agency)" }. */
  employers: [
    { name: "Northwind Labs" },
    { name: "Contoso" },
    { name: "Fabrikam Studio" },
    { name: "Freelance clients" },
  ] as { name: string; note?: string }[],
  skills: [
    "B2B SaaS", "Enterprise UX", "Workflow discovery", "Information architecture", "Interaction design",
    "Design systems", "Edge cases", "Usability testing", "Visual design", "Stakeholder alignment", "Design critique",
  ],
  stats: [
    { value: "6+", caption: "years across product, web and visual design" },
    { value: "~4", caption: "years designing enterprise tools at Northwind Labs" },
  ],
  focus: ["Enterprise UX", "B2B SaaS", "AI/ML-enabled products", "Design systems", "Usability testing"],
};

export const approach = [
  {
    id: "discovery",
    tab: "Workflow discovery",
    title: "Map the work before drawing the screen",
    tasks: [
      { title: "Turn requirements into user flows", text: "Business requirements and operational workflows become flows the team can test." },
      { title: "Structure the information", text: "Information architecture that keeps data-rich applications easy to navigate." },
      { title: "Frame the problem together", text: "I work with product and engineering to agree on the problem before the solution." },
    ],
    image: { ...assets.graph, alt: "Placeholder: a map of how the pieces of a product connect." },
    caption: "Sample project · Information map",
  },
  {
    id: "interaction",
    tab: "Interaction design",
    title: "Design every state, not just the happy path",
    tasks: [
      { title: "Prototype multi-step tasks", text: "From wireframes to high-fidelity prototypes for long, multi-step work." },
      { title: "Document states and edge cases", text: "Loading, empty, error and no-access states are specified before the build starts." },
      { title: "Protect design intent", text: "I review the working build so usability survives implementation." },
    ],
    image: { ...assets.table, alt: "Placeholder: a table of records with status filters." },
    caption: "Sample project · Review table",
  },
  {
    id: "systems",
    tab: "Design systems",
    title: "Build it once, keep every screen consistent",
    tasks: [
      { title: "Reusable Figma components", text: "A shared kit for the patterns enterprise screens repeat most." },
      { title: "Patterns for dense data", text: "Tables, filters and status patterns that hold up in data-rich screens." },
      { title: "Predictable handoff", text: "Consistent components and specs, so engineering builds what was designed." },
    ],
    image: { ...assets.dashboard, alt: "Placeholder: a dashboard built from shared components." },
    caption: "Sample project · Dashboard",
  },
  {
    id: "research",
    tab: "Research & validation",
    title: "Let real behaviour steer the next iteration",
    tasks: [
      { title: "Evaluate usability", text: "Research and usability evaluations with qualitative and quantitative methods." },
      { title: "Synthesize what people do", text: "Feedback and behaviour turned into findings the team can act on." },
      { title: "Iterate on friction", text: "Find where people struggle, then change the concept to remove it." },
    ],
    image: { ...assets.journey, alt: "Placeholder: a customer journey map." },
    caption: "Sample project · Customer journey",
  },
] as const;

/** Months are counted from Jan 2017 (0) across a 120-month axis. */
export const roles = [
  {
    title: "Senior Product Designer",
    org: "Northwind Labs",
    orgNote: "(full-time)",
    dates: "Feb 2022 – Present",
    location: "Your City",
    start: 61,
    end: 119,
    kind: "current",
    points: [
      "Own end-to-end UX for internal enterprise tools, from business requirements to user flows, information architecture and shipped interfaces.",
      "Work with product managers and engineering across concurrent projects: framing problems and explaining design decisions.",
      "Design multi-step interactions and high-fidelity prototypes, and document states and edge cases so the design survives implementation.",
      "Build reusable Figma components and patterns for data-rich screens, which keeps them consistent and makes handoff predictable.",
      "Run research and usability evaluations, then turn feedback and behaviour into changes to the concept.",
      "Mentor junior designers through critiques and shared design standards.",
    ],
  },
  {
    title: "Product Designer",
    org: "Contoso",
    dates: "Feb 2021 – Feb 2022",
    location: "Your City",
    start: 49,
    end: 61,
    kind: "short",
    points: ["Designed websites, landing pages and internal tools from stakeholder requirements."],
  },
  {
    title: "Designer",
    org: "Fabrikam Studio",
    dates: "Jan 2020 – Jan 2021",
    location: "Your City",
    start: 36,
    end: 48,
    kind: "short",
    points: ["Designed digital interfaces and visual assets with a focus on hierarchy and clarity."],
  },
  {
    title: "Freelance Designer",
    org: "Self-employed",
    orgNote: "(concurrent)",
    dates: "Jul 2017 – Feb 2022",
    start: 6,
    end: 61,
    kind: "concurrent",
    points: ["UX, product and web design for clients, from discovery and concepts through iteration and handoff."],
  },
] as const;

export const collaboration = [
  { quote: "I agree on the problem before proposing a solution, then explain the reasoning behind each design decision.", who: "With product managers", tags: "Problem framing · rationale", icon: "target" },
  { quote: "I weigh user needs against implementation limits, and document states and edge cases so the intent survives the build.", who: "With engineering", tags: "Feasibility · handoff", icon: "code" },
  { quote: "I turn stakeholder requirements into experiences people can use, without losing sight of the business goal.", who: "With stakeholders", tags: "Requirements · alignment", icon: "briefcase" },
  { quote: "I mentor junior designers through critiques and shared standards, and argue for the people using the product.", who: "With the design team", tags: "Critique · standards", icon: "pen" },
  { quote: "I take client work from discovery and first concepts through iteration and handoff.", who: "With clients", tags: "Discovery · delivery", icon: "users" },
] as const;

export const credentials = {
  tools: ["Figma: components & prototyping", "Sketch", "Adobe Creative Suite", "Framer"],
  developing: ["Tableau", "SQL", "Python / Pandas"],
  education: [
    { title: "Master’s degree, Your Subject", detail: "Your University · in progress" },
    { title: "Bachelor’s degree, Your Subject", detail: "Your University" },
  ],
  certifications: [
    { title: "Your First Certification", issuer: "Issuing Organisation", short: "Org" },
    { title: "Your Second Certification", issuer: "Issuing Organisation", short: "Org" },
    { title: "Your Third Certification", issuer: "Issuing Organisation", short: "Org" },
  ],
} as const;
