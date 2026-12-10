/** Copy for the sample case study. Duplicate this file and src/app/work/sample-project for each new case study. */
export const sampleProjectCopy = {
  title: "Sample Project",
  subtitle: "One line on the outcome: what got easier, faster or clearer for the people using it.",
  category: "Enterprise UX · Workflow Automation",
  introduction: "Two or three sentences of context: who the product is for, what they were trying to get done, and what you were asked to design.",
  status: "Placeholder case study · Replace with your own",
  metadata: [
    { label: "Role", value: "Lead product designer" },
    { label: "Team", value: "1 PM · 4 engineers" },
    { label: "Timeline", value: "6 months" },
    { label: "Status", value: "Shipped" },
  ],
  challenge: {
    title: "The problem",
    paragraphs: [
      "Describe what was going wrong before your work. Keep it concrete: what people did, where they got stuck, and what that cost the business.",
      "Then say how you found out: interviews, analytics, support tickets, a workflow audit. One or two methods are enough.",
    ],
  },
  decisions: {
    title: "Three design decisions",
    items: [
      { title: "First decision", copy: "What you changed and why. Show the earlier and the proposed version side by side in the viewer." },
      { title: "Second decision", copy: "A second change, with the trade-off you weighed and the reason you chose this direction." },
      { title: "Third decision", copy: "A third change. Close with what it made possible for the people using the product." },
    ],
  },
  solution: {
    title: "The final flow",
    paragraph: "Walk through the finished flow, one screen per step. The viewer below switches between them.",
  },
  results: {
    title: "Outcome",
    paragraphs: [
      "What happened after it shipped. Use real numbers only if you have them and are allowed to share them; otherwise describe the qualitative change.",
    ],
  },
  reflection: {
    title: "What I would do next",
    paragraph: "One honest paragraph on what you would test, change or measure next.",
  },
} as const;

export const sampleProjectContents = [
  { id: "overview", title: "Overview" },
  { id: "challenge", title: "Problem" },
  { id: "decisions", title: "Decisions" },
  { id: "solution", title: "Final flow" },
  { id: "results", title: "Outcome" },
  { id: "reflection", title: "Next steps" },
] as const;
