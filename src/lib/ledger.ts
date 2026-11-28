/**
 * Before → after rows for the v3 homepage ledger. Every figure is quoted from the "impact"
 * list of the case study it links to (src/lib/caseStudies.ts); change both together.
 */
export interface LedgerRow {
  measure: string;
  before: string;
  after: string;
  product: string;
  slug: string;
}

export const ledgerRows: LedgerRow[] = [
  {
    measure: "Monthly sales",
    before: "₹30–40L",
    after: "₹1–2Cr",
    product: "Placement Guarantee Courses",
    slug: "placement-guarantee-courses",
  },
  {
    measure: "Signup rate",
    before: "2%",
    after: "15%",
    product: "Growth funnel overhaul",
    slug: "growth-funnel-overhaul",
  },
  {
    measure: "Course completion",
    before: "25%",
    after: "44%",
    product: "Learning experience",
    slug: "rebuilding-the-learning-experience",
  },
  {
    measure: "Monthly placements",
    before: "5–6",
    after: "15–20",
    product: "Competency guardrails",
    slug: "competency-guardrails",
  },
  {
    measure: "Interview clear rate",
    before: "2–3 in 10",
    after: "8 in 10",
    product: "Competency guardrails",
    slug: "competency-guardrails",
  },
  {
    measure: "Time to activation",
    before: "4 days",
    after: "10 mins",
    product: "Career Launchpad",
    slug: "career-launchpad",
  },
];
