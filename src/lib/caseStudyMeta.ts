/**
 * The "in 60 seconds" summary for each v3 case study page. Roles are quoted from the case
 * study text ("As PM-II…", "As SPM…", "I owned…"); dates are Harsh's. A field nobody has
 * confirmed is left out rather than guessed.
 */
export interface CaseStudyMeta {
  role: string;
  when?: string;
  /** The problem in one line, condensed from the case study's own Problem section. */
  problem: string;
}

export const caseStudyMeta: Record<string, CaseStudyMeta> = {
  "growth-funnel-overhaul": {
    role: "PM-II, owner of the Specialization line",
    problem:
      "Real traffic, but a funnel that leaked at every step: few signups, fewer applications, almost no payments.",
  },
  "placement-guarantee-courses": {
    role: "Owner, from first launch to the version that scaled",
    when: "2021 → Sep 2023",
    problem:
      "Find a higher-ticket product learners would pay a premium for, right after a bundled offering had failed.",
  },
  "rebuilding-the-learning-experience": {
    role: "Senior PM, solo PM on the revamp",
    problem:
      "Three parallel tracks, each on its own rhythm, and learners who couldn’t tell what was due or what came next.",
  },
  "competency-guardrails": {
    role: "Senior PM, owner of placement outcomes",
    problem:
      "A placement funnel that leaked at every stage, fed by a programme optimised for graduates rather than hires.",
  },
  "career-launchpad": {
    role: "Owner of the 0→1 replacement",
    when: "Signups Mar 2026 · first cohort 1 Apr 2026",
    problem:
      "PGC had been shut down, and Internshala needed a learner monetisation model that didn’t depend on sales headcount or ops load.",
  },
};
