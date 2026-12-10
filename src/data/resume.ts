/** The HTML résumé page. Placeholder content for a fictional designer: replace it with your own. */
export const resume = {
  name: "Jordan Lee",
  title: "Product / UX Designer",
  focus: "Enterprise & AI-driven experiences.",
  location: "Your City, Country",
  email: "hello@example.com",
  summary: "I design for complex workflows. Over 6+ years across enterprise platforms, B2B SaaS and AI-assisted tools, I’ve worked from discovery and research through prototyping, design systems and engineering handoff.",
  experience: [
    {
      role: "Senior Product Designer",
      company: "Northwind Labs",
      period: "Feb 2022 – Present",
      location: "Your City, Country",
      points: [
        "Own end-to-end UX for internal enterprise tools, from discovery and workflow mapping to prototypes and shipped interfaces.",
        "Plan and run user research and usability testing, using qualitative and quantitative methods to validate concepts.",
        "Partner with product managers and engineers across concurrent initiatives, explaining design rationale and clarifying interaction states and edge cases.",
        "Create reusable Figma components for data-rich interfaces, support implementation, and mentor junior designers through critiques.",
      ],
    },
    {
      role: "Product Designer",
      company: "Contoso",
      period: "Feb 2021 – Feb 2022",
      location: "Your City, Country",
      points: [
        "Designed websites, landing pages and internal tools that turned business goals into clear digital experiences.",
        "Worked across functions to align design with stakeholder priorities and usability standards.",
      ],
    },
    {
      role: "Designer",
      company: "Fabrikam Studio",
      period: "Jan 2020 – Jan 2021",
      location: "Your City, Country",
      points: ["Designed digital interfaces and engagement assets with a focus on clarity, hierarchy and usability."],
    },
    {
      role: "Freelance Designer · UX, Product & Visual",
      company: "Self-employed",
      period: "Jul 2017 – Feb 2022",
      location: "Your City, Country",
      points: [
        "Delivered UX, product, web, brand and visual design for clients, balancing user needs, business goals and speed.",
        "Managed engagements from brief and concept through execution and design handoff.",
      ],
    },
  ],
  skills: [
    { title: "Product & interaction", items: ["Product design", "Enterprise UX", "B2B SaaS", "AI/ML interfaces", "Information architecture", "Design systems"] },
    { title: "Research & validation", items: ["Workflow discovery", "User research", "Usability testing", "Qualitative & quantitative methods"] },
    { title: "Prototyping & storytelling", items: ["Wireframing", "Interactive prototyping", "Data-rich interfaces", "Information visualization"] },
    { title: "Collaboration & delivery", items: ["Design rationale", "Stakeholder presentations", "Product & engineering partnership", "Design handoff"] },
    { title: "Design tools", items: ["Figma", "Sketch", "Photoshop", "Illustrator", "After Effects"] },
    { title: "Data & web · Developing", items: ["Tableau", "SQL", "Python / Pandas", "HTML", "CSS", "JavaScript"] },
  ],
  education: [
    { degree: "Master’s degree", subject: "Your Subject", institution: "Your University", location: "Your City, Country", status: "In progress" },
    { degree: "Bachelor’s degree", subject: "Your Subject", institution: "Your University", location: "Your City, Country", status: "" },
  ],
  certifications: [
    { title: "Your First Certification", issuer: "Issuing Organisation" },
    { title: "Your Second Certification", issuer: "Issuing Organisation" },
    { title: "Your Third Certification", issuer: "Issuing Organisation" },
  ],
} as const;
