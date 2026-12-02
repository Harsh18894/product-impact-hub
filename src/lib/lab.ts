/**
 * AI lab projects for the v3 homepage cards and the /lab/:slug pages.
 * Sources: each project's README (Hachi's "Highlights for reviewers" and evals/migration/README.md),
 * Hachi's landing page, and Gist's results table. Quote, don't round up; change the source and this together.
 */

export type ResultStatus = "pass" | "below" | "measured" | "better" | "worse";

export interface LabResult {
  measure: string;
  /** Either a before → after pair, or a single result. */
  before?: string;
  result: string;
  target?: string;
  status: ResultStatus;
}

export interface LabProject {
  slug: "hachi" | "gist";
  name: string;
  year: string;
  /** Who built it and how, shown on the card and the page. */
  credit: string;
  tagline: string;
  summary: string;
  note?: string;
  demo: string;
  repo: string;
  stack: string[];
  rule: { title: string; body: string };
  proof: { value: string; label: string }[];
  images: { src: string; alt: string; width: number; height: number }[];
  features: { title: string; body: string }[];
  flow: { title: string; intro: string; stages: { name: string; note: string; optional?: boolean }[] };
  results: { title: string; intro: string; rows: LabResult[]; footnote?: string };
  decisions: { title: string; body: string }[];
  limits: string[];
}

export const labProjects: LabProject[] = [
  {
    slug: "hachi",
    name: "Hachi",
    year: "2026",
    credit: "Designed and built solo, with Claude Code and Cursor.",
    tagline: "Your career pal: a free AI career coach that shows where your experience can take you.",
    summary:
      "Hachi reads your résumé, suggests three realistic career directions, and builds a week-by-week plan for the one you pick. It also reviews your résumé, on its own or against a specific job posting. Free, no signup, works on phones, with a fictional sample résumé to try first.",
    note: "Built mainly for job seekers in India: the homepage demo is a Bengaluru fintech profile with salaries in ₹ LPA, and job-search steps point to LinkedIn, Naukri and iimjobs. It also calibrates salaries for the US, UK, Australia, Canada and Singapore.",
    demo: "https://ai-career-coach-taupe-beta.vercel.app",
    repo: "https://github.com/Harsh18894/ai-career-coach",
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Zod",
      "OpenAI API",
      "Upstash Redis",
      "Vercel",
      "Vitest",
    ],
    rule: {
      title: "It never invents an achievement.",
      body: "Turning “worked on billing” into “cut billing latency 40%” reads better, and it is a lie the candidate then has to defend in an interview. Grounding is enforced in code, not just in prompts: after generation, fabricated numbers, invented work, unverifiable links and ungrounded quotes are rejected. A missing number becomes a blank like [X%] for the candidate to fill in.",
    },
    proof: [
      { value: "−48%", label: "time to the first career path" },
      { value: "4–7×", label: "cheaper after the model switch" },
      { value: "24 / 24", label: "evals passing, up from 19 / 24" },
    ],
    images: [
      {
        src: "/lab/hachi-home.jpg",
        alt: "Hachi's homepage: “See where your experience can take you”, with buttons to find career paths or review a résumé, and a diagram branching from “You” to the safest step, the move to aim for and the biggest stretch.",
        width: 1600,
        height: 784,
      },
      {
        src: "/lab/hachi-demo.jpg",
        alt: "Hachi's homepage demo on a fictional Bengaluru fintech profile, a Senior Analyst in revenue operations: three directions, the chosen one paying ₹25–38 LPA with a “matches the evidence” check, and a 14-week plan split into build, practise and apply.",
        width: 1600,
        height: 1222,
      },
      {
        src: "/lab/hachi-plan.jpg",
        alt: "Hachi's plan for a chosen Senior Product Analyst direction: 3–4 months, 14 weeks at 4–6 hours a week, indicative pay ₹22–36 LPA, a progress bar and why the path fits.",
        width: 1440,
        height: 900,
      },
      {
        src: "/lab/hachi-paths.jpg",
        alt: "Three career directions side by side (safest step, aim here, biggest stretch), each with why it fits, skills already held, skills needed, time, indicative pay in ₹ LPA and an honest check that flags the stretch as a reach.",
        width: 960,
        height: 1150,
      },
      {
        src: "/lab/hachi-review.jpg",
        alt: "Hachi's line-by-line résumé review: an original bullet, the suggested rewrite with Hachi's words underlined, and a blank like [what changed as a result, and by how much] where a number is missing.",
        width: 790,
        height: 900,
      },
    ],
    features: [
      {
        title: "Four ways to start",
        body: "Upload a PDF (a LinkedIn “Save to PDF” export works), paste text, build a profile in a short adaptive chat with no résumé, or use a fictional sample.",
      },
      {
        title: "Three directions per deck",
        body: "The safest step, the one to aim for, and the biggest stretch. Each cites a real fact from the résumé and has an indicative salary range calibrated to the market.",
      },
      {
        title: "An honest ambition check",
        body: "Every direction says plainly when a target is a reach for the evidence, instead of making every option sound equally within grasp.",
      },
      {
        title: "A week-by-week plan",
        body: "A phased roadmap (learn → build → practise → apply), sized to the person’s starting point for the direction they pick.",
      },
      {
        title: "Résumé review",
        body: "Line by line, or checked against a job posting. It never invents achievements: a missing number becomes a blank like [X%] to fill in.",
      },
      {
        title: "Private by default",
        body: "No account, no third-party trackers, and the plan is stored in the user’s own browser.",
      },
    ],
    flow: {
      title: "Five stages, tracked explicitly",
      intro:
        "An explicit session state machine: it always knows which stage it is in, instead of guessing intent from the chat. The gates before a recommendation are checked in code.",
      stages: [
        { name: "Profile", note: "Built from a résumé, a paste, a short chat or the sample." },
        { name: "Understand", note: "Adaptive questions about where the person wants to go." },
        { name: "Recommend", note: "Three directions, only once the gates in code pass." },
        { name: "Roadmap", note: "A phased, week-by-week plan for the chosen direction." },
        { name: "Close", note: "The session ends; the plan stays in the browser." },
      ],
    },
    results: {
      title: "The model migration",
      intro:
        "When gpt-5-nano and gpt-5-mini were retired in December 2026, the replacements were benchmarked before the switch: frozen legacy outputs, a recalibrated judge, blind pairwise comparisons and three held-out sets.",
      rows: [
        { measure: "Eval checks passing (of 24)", before: "19 / 24", result: "24 / 24", status: "better" },
        { measure: "Speed after the switch to gpt-6-luna", result: "About 2× faster", status: "better" },
        { measure: "Cost after the switch to gpt-6-luna", result: "4–7× cheaper", status: "better" },
        { measure: "Time to the first career path (earlier latency pass)", result: "−48%", status: "better" },
        { measure: "Quality through the latency pass", result: "Unchanged", status: "measured" },
        { measure: "Automated tests (Vitest)", result: "555", status: "measured" },
      ],
      footnote:
        "The eval harness has 24 checks: deterministic invariants plus an LLM judge, with a free snapshot mode for CI.",
    },
    decisions: [
      {
        title: "Benchmark before you migrate",
        body: "When the old models were retired, the replacement wasn’t picked on reputation. Legacy outputs were frozen as the baseline, the judge was recalibrated, and candidates were compared blind, pairwise, on three held-out sets before gpt-6-luna went in.",
      },
      {
        title: "Show it streaming, but only once it’s checked",
        body: "Each path, plan phase and review finding appears as soon as it has been validated, so the page feels fast, and nothing unchecked is ever shown.",
      },
      {
        title: "Built for India first",
        body: "The demo is a Bengaluru fintech profile, salaries are in ₹ LPA, and job-search steps point to LinkedIn, Naukri and iimjobs. Other markets get salaries calibrated to where the person is.",
      },
      {
        title: "Every cost has a ceiling",
        body: "It’s a public demo that spends real money, so it has per-IP rate limits, a global daily spend cap, invisible bot checks and per-session ceilings.",
      },
      {
        title: "Measurement without a third-party pixel",
        body: "The privacy promise is no trackers, so analytics are first-party, with no third-party pixel and no personal data.",
      },
    ],
    limits: [
      "Per-session ceilings key off a session id the client supplies, so a determined user can rotate them. The per-IP limits and the daily spend cap are what actually bound abuse.",
      "If the rate-limit store is unreachable, the limits and the daily budget are off until it recovers. It fails open so an outage elsewhere doesn’t take the app down.",
      "Salary ranges are indicative, calibrated to the market named, not a figure anyone has been offered.",
    ],
  },
  {
    slug: "gist",
    name: "Gist",
    year: "2026",
    credit: "Designed and built solo, with Claude Code and Cursor.",
    tagline: "A product-intelligence copilot that shows its work.",
    summary:
      "Gist turns customer feedback, support tickets, product documents and usage data into decisions you can trace: recurring problems, evidence-backed opportunities, a transparent priority score, experiment ideas and root-cause investigations. Every claim links back to the records behind it.",
    note: "All data is synthetic. “Pulse” is a fictional SaaS product, built to learn retrieval and evaluation properly.",
    demo: "https://gist-tau.vercel.app",
    repo: "https://github.com/Harsh18894/Gist",
    stack: ["Next.js 15", "FastAPI", "SQLite FTS5", "NumPy", "OpenAI embeddings"],
    rule: {
      title: "Targets first. Then one run.",
      body: "Every milestone had acceptance targets written before any run, set deliberately high. Held-out tests ran exactly once. A result that fell short is shown as below target, recorded with its cause, and never fixed by re-tuning against the test.",
    },
    proof: [
      { value: "$0.14", label: "total AI spend for the whole project" },
      { value: "4 / 4", label: "unanswerable questions correctly declined" },
      { value: "25", label: "security tests passing" },
    ],
    images: [
      {
        src: "/lab/gist-overview.jpg",
        alt: "Gist overview: 400 feedback records, 78% negative, with a chart of feedback per month.",
        width: 800,
        height: 500,
      },
      {
        src: "/lab/gist-investigation.jpg",
        alt: "A Gist AI investigation report explaining an activation drop, with each claim citing its steps and a confidence level.",
        width: 800,
        height: 500,
      },
      {
        src: "/lab/gist-evaluation.jpg",
        alt: "Gist's evaluation page comparing retrieval strategies, each number traced to a versioned result file.",
        width: 800,
        height: 500,
      },
    ],
    features: [
      {
        title: "Ask Gist",
        body: "Ask in plain language. It ranks the relevant sources with hybrid keyword and vector retrieval, writes a cited answer, and declines when the evidence is thin.",
      },
      {
        title: "Issues → opportunities",
        body: "Clusters 400 feedback records into recurring themes, then turns each into an opportunity: who is affected, how often, linked tickets, assumptions and unknowns.",
      },
      {
        title: "A priority score you can read",
        body: "Measured parts come from the data. Strategic fit and effort are your estimates, labelled as such. Revenue and effort are never made up.",
      },
      {
        title: "Experiments, marked unvalidated",
        body: "One drafted experiment per opportunity: hypothesis, metric, guardrails and design, checked automatically and clearly marked as not validated.",
      },
      {
        title: "Investigate",
        body: "“Why did activation drop in October?” A bounded plan, read-only analytics tools, then a report that must cite every step and never claim certainty.",
      },
      {
        title: "Evaluation, in the product",
        body: "Every quality, cost and reliability number is traced to a versioned result file, with who judged it and what it cost.",
      },
    ],
    flow: {
      title: "From records to a decision",
      intro:
        "One pipeline, kept inspectable end to end. The evidence gate is the step that lets it say “I don’t know”.",
      stages: [
        { name: "Records", note: "Feedback, tickets, PRDs, release notes, and 155k product events." },
        { name: "Retrieve", note: "Hybrid keyword + vector search over SQLite, no vector database." },
        { name: "Evidence gate", note: "Too little evidence, and it declines instead of answering." },
        { name: "Cite", note: "Every claim links to the records it rests on." },
        { name: "Decide", note: "Issues → opportunities → priorities → experiments." },
        { name: "Evaluate", note: "Against answer keys that are never indexed." },
      ],
    },
    results: {
      title: "Results, against targets set in advance",
      intro:
        "The misses stay in the table. Each one is marked below target, with its cause recorded in the repository.",
      rows: [
        { measure: "Security: injection, unsafe SQL, fabricated citations, key leaks", result: "25 tests pass", target: "all pass", status: "pass" },
        { measure: "Unanswerable questions correctly declined", result: "4 of 4", target: "100%", status: "pass" },
        { measure: "Ticket-link precision / top document correct", result: "0.88 / 1.00", target: "≥ 0.80 / ≥ 0.75", status: "pass" },
        { measure: "Top-10 overlap when any priority weight moves ±50%", result: "9.6 of 10", target: "≥ 7", status: "pass" },
        { measure: "Clustering purity / issue recall", result: "0.91 / 0.82", target: "≥ 0.85 / ≥ 0.75", status: "pass" },
        { measure: "Planted root causes found", result: "4 of 6", target: "≥ 4", status: "pass" },
        { measure: "Number of themes", result: "64", target: "≤ 24", status: "below" },
        { measure: "Answers rated good by the owner (benchmarks 4 and 5)", result: "8 and 9 of 20", target: "≥ 10", status: "below" },
        { measure: "Useful AI experiment drafts", result: "5 of 10", target: "≥ 6", status: "below" },
      ],
      footnote: "Full detail, with file hashes, is on Gist's in-app Evaluation page.",
    },
    decisions: [
      {
        title: "No LangChain, no vector database",
        body: "The whole corpus fits in SQLite with full-text search and stored embeddings, so every step stays inspectable instead of hidden in a framework.",
      },
      {
        title: "Measured and estimated, labelled apart",
        body: "The priority score separates what came from the data from what you guessed. A number the data can’t support is never filled in.",
      },
      {
        title: "The AI judge was calibrated, then not adopted",
        body: "An automated AI judge was built and calibrated, then deliberately not adopted. Human review stayed the measure of answer quality.",
      },
      {
        title: "A public demo that can’t run up a bill",
        body: "Read-only for visitors, rate-limited on every route, paid AI behind an access code with per-visitor limits, a daily budget and a capped OpenAI project.",
      },
    ],
    limits: [
      "Synthetic data only: it shows the method works on a controlled dataset with known answers, not on a real company’s feedback.",
      "Questions that span several sources, or contradict each other, are the main answer-quality weakness.",
      "AI root-cause reports are cautious: none was ever rated high-confidence, one timed out, and one misread a launch as a tracking gap.",
    ],
  },
];

export const labProjectBySlug = new Map(labProjects.map((p) => [p.slug, p]));
