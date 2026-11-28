/**
 * Milestones for the v3 "arc" ruler, oldest first. Dates come from the résumé and from Harsh
 * (JOS 2021, PGC Sep 2023, PGC closed to new enrolments Mar 2026, Career Launchpad cohorts
 * from 1 Apr 2026). A milestone without a confirmed date can omit `year`.
 * `kind: "ended"` marks a product that was shut down: it is struck through in red.
 */
export interface Milestone {
  year?: string;
  title: string;
  note: string;
  kind?: "ended";
}

export const milestones: Milestone[] = [
  {
    year: "2017",
    title: "TCS Digital Impact Square",
    note: "MIT Media Lab Emerging Worlds fellow. Co-founded FARMSS: soil tests in ~20 minutes, not days.",
  },
  {
    year: "2017",
    title: "Content & teaching, Internshala",
    note: "Launched 90+ courses, ~19% of company revenue, rated 4.4 / 5.",
  },
  {
    year: "2020",
    title: "Product Manager",
    note: "Moved into product. Promoted PM-I → PM-II → Senior PM.",
  },
  {
    year: "2021",
    title: "Job-oriented specializations",
    note: "The first framing: 60–80 payments a month. Placement assistance followed in 2022.",
  },
  {
    year: "Sep 2023",
    title: "Placement Guarantee Courses",
    note: "After a placement guarantee earlier in 2023, the reframe that clicked: 1,000+ payments a month.",
  },
  {
    year: "Mar 2026",
    title: "PGC shut down",
    note: "Closed to new enrolments after an unfiltered audience wore down outcomes. I'd argued for filtering intent, and lost.",
    kind: "ended",
  },
  {
    year: "Apr 2026",
    title: "Career Launchpad",
    note: "The AI-led, ₹2,999 replacement. Signups opened in March; 1,000 paid learners in 2 months.",
  },
  {
    year: "2026",
    title: "Hachi & Gist",
    note: "Two AI products built solo, each judged against a quality bar written down first.",
  },
];
