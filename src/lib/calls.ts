/**
 * "Calls I got wrong" sheets on the v3 homepage. Each one is drawn from the reflections already
 * published on the site: the old How I Think section and the case studies' "What I'd do
 * differently" lists (src/lib/caseStudies.ts). Keep them in step.
 */
export interface WrongCall {
  call: string;
  happened: string;
  now: string;
  slug: string;
  product: string;
}

export const wrongCalls: WrongCall[] = [
  {
    call: "I skipped the research I said we didn’t have time for.",
    happened:
      "Investor time pressure pushed against a research-first path, and roughly a year went into iterations before we reached the right offering. Two months of interviews up front would likely have landed a placement-specific product on the first try.",
    now: "Front-load the research you think you can’t afford.",
    slug: "placement-guarantee-courses",
    product: "Placement Guarantee Courses",
  },
  {
    call: "I lost the argument that mattered most.",
    happened:
      "I pushed for intent filtering at PGC admission and was overruled. Learners who enrolled for the guarantee alone, expecting the outcome without the effort, wore down quality until the product was shut down.",
    now: "Filter for the right users, even when it shrinks the number. I later did it on purpose with competency guardrails: fewer graduates, three times the placements.",
    slug: "competency-guardrails",
    product: "Competency guardrails",
  },
  {
    call: "We spent two months on basics we should have shipped on day one.",
    happened:
      "No Google login, no automatic use of the résumé ~70% of users already had on Internshala, and dummy discounts. Fixing them cost at least two months of avoidable experiments.",
    now: "Ship the obvious things first, then experiment.",
    slug: "placement-guarantee-courses",
    product: "Placement Guarantee Courses",
  },
  {
    call: "I tested pricing one step at a time.",
    happened:
      "Promotional pricing lifted enrolment 4×, but each variant ran after the last one finished, so finding the winning model took longer than it needed to.",
    now: "Run the variants in parallel and scale the one that wins.",
    slug: "growth-funnel-overhaul",
    product: "Growth funnel overhaul",
  },
];

/** The principle the homepage closes on, in Harsh's own words from the How I Think section. */
export const principle = [
  "I’d rather shrink",
  "a number on purpose",
  "than grow one that’s",
  "quietly killing",
  "the brand",
];
