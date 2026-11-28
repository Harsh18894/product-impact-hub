/**
 * Cards for the v3 "Selected work" track. Every number is quoted from the case study it links
 * to (src/lib/caseStudies.ts); change both together. Ordered as the story ran.
 */
export interface WorkCard {
  slug: string;
  title: string;
  /** The decision the case study is about, in one line. */
  call: string;
  stat: { before?: string; after: string; label: string };
  facts: string[];
}

export const workCards: WorkCard[] = [
  {
    slug: "growth-funnel-overhaul",
    title: "The growth funnel",
    call: "Rebuild the funnel end to end, from the signup page to the first sales call.",
    stat: { before: "0.05%", after: "2%", label: "payment rate" },
    facts: ["Signup 2% → 15%", "Applications 10% → 60%", "First call 1 day → 15 min"],
  },
  {
    slug: "placement-guarantee-courses",
    title: "Placement Guarantee Courses",
    call: "Stop selling the training. Sell the job it leads to.",
    stat: { before: "60–80", after: "1,000+", label: "payments a month" },
    facts: ["Enrolment 0.01% → 0.2%", "Organic traffic 1% → 5%", "Sales team 2 → 50"],
  },
  {
    slug: "rebuilding-the-learning-experience",
    title: "The learning experience",
    call: "Three parallel tracks, made navigable from one clear view.",
    stat: { before: "70%", after: "99%", label: "start the first module" },
    facts: ["Completion 25% → 44%", "Graduation 18% → 30%"],
  },
  {
    slug: "competency-guardrails",
    title: "Competency guardrails",
    call: "Graduate fewer learners, on purpose, so that more of them get hired.",
    stat: { before: "5–6", after: "15–20", label: "placements a month" },
    facts: [
      "Graduation capped 32% → ~26%",
      "Interview clear rate 2–3 → 8 in 10",
      "100+ fake employers removed",
    ],
  },
  {
    slug: "career-launchpad",
    title: "Career Launchpad",
    call: "Replace a sales-led, ₹1–2 crore a month product with a ₹2,999 self-serve one.",
    stat: { after: "1,000", label: "paid learners in 2 months" },
    facts: ["CAC down ~90%", "Activation 4 days → 10 mins", "Weekly active learners +40%"],
  },
];
