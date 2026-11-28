/**
 * AI lab projects for the v3 homepage cards and the /lab/:slug pages.
 * Sources: each project's README, Hachi's landing page and evals/baselines/latency-after.md,
 * and Gist's results table. Quote, don't round up; change the source and this together.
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
    tagline: "An AI career coach that has to show where every recommendation came from.",
    summary:
      "Talk through where your career is going and get three specific paths, each traceable to something real in your background, then a week-by-week plan for the one you pick. A second surface reviews your résumé at the bar for your actual stage.",
    demo: "https://ai-career-coach-taupe-beta.vercel.app",
    repo: "https://github.com/Harsh18894/ai-career-coach",
    stack: ["Next.js", "TypeScript", "OpenAI", "Upstash Redis", "Vercel BotId", "Turnstile", "Vitest"],
    rule: {
      title: "It never invents a number.",
      body: "Turning “worked on billing” into “cut billing latency 40%” reads better, and it is a lie the candidate then has to defend in an interview. Every rewrite is checked in code before it is returned: a figure that isn’t in the candidate’s own words becomes a labelled blank, like [X%], or the finding is thrown out. An eval fails the build if a fabrication gets through.",
    },
    proof: [
      { value: "−48%", label: "time to first career path (P50)" },
      { value: "−26%", label: "AI cost per session" },
      { value: "20 / 21", label: "evals still passing after the speed-up" },
    ],
    images: [
      {
        src: "/lab/hachi-paths.jpg",
        alt: "Hachi showing three career paths for a sample profile: conservative, realistic and ambitious, each with a salary range and a 'why this fits' link.",
        width: 1600,
        height: 905,
      },
      {
        src: "/lab/hachi-roadmap.jpg",
        alt: "Hachi's twelve-week plan for a chosen path, phased into skills, a project, proof and applying.",
        width: 1600,
        height: 895,
      },
      {
        src: "/lab/hachi-trust.jpg",
        alt: "Hachi's 'why trust it' panel: evidence-based, no invented numbers, it won't guess, inspectable.",
        width: 1600,
        height: 1141,
      },
    ],
    features: [
      {
        title: "Five ways in",
        body: "Upload a PDF or a LinkedIn export, paste text, answer a short adaptive Q&A with no résumé at all, or run on a sample profile.",
      },
      {
        title: "It won’t recommend too early",
        body: "No paths until the conversation has produced a concrete skill and a real sense of direction. That gate is checked in code, not left to the model’s own judgement.",
      },
      {
        title: "Three traceable paths",
        body: "Each path cites something specific the candidate said or did, with a market-calibrated salary range, upskills, a first move, and an honest ambition check.",
      },
      {
        title: "Decline and refine",
        body: "Turn a set of paths down and get a fresh, non-overlapping set. After two declines it stops reshuffling and asks what you would change.",
      },
      {
        title: "A week-by-week plan",
        body: "Lock a path in and get a phased roadmap pitched at your actual skill level for that path. The session stays open for follow-ups.",
      },
      {
        title: "Résumé review at your bar",
        body: "The same bullet is fine from a student and a miss from someone eight years in, so it works out your stage, shows its reasoning, and lets you override it.",
      },
    ],
    flow: {
      title: "Seven stages, tracked explicitly",
      intro:
        "The session always knows which stage it is in, instead of guessing intent from the chat. Two stages are detours that only some sessions take.",
      stages: [
        { name: "Profile", note: "Build a profile from a résumé, a paste or guided questions." },
        { name: "Understand", note: "Adaptive questions; nothing already answered is asked again." },
        { name: "Country", note: "Asked once if the résumé spans markets, so salaries calibrate.", optional: true },
        { name: "Recommend", note: "Three paths, only once the gates in code pass." },
        { name: "Preferences", note: "After two declined sets, ask what to change.", optional: true },
        { name: "Roadmap", note: "A phased, week-by-week plan for the chosen path." },
        { name: "Close", note: "A wrap-up that names the pattern, even across rejected paths." },
      ],
    },
    results: {
      title: "The latency pass",
      intro:
        "Same harness, same six sessions, before and after. The goal was speed without losing quality, so the eval pass rate is in the table too.",
      rows: [
        { measure: "Résumé upload → first path card (P50)", before: "109.8s", result: "56.8s", status: "better" },
        { measure: "Résumé upload → first path card (P95)", before: "142.1s", result: "65.4s", status: "better" },
        { measure: "Chat, time to first token (P50)", before: "7.1s", result: "2.8s", status: "better" },
        { measure: "Path chosen → roadmap shown (P50)", before: "34.0s", result: "30.6s", status: "better" },
        { measure: "AI cost per session (P50)", before: "$0.0243", result: "$0.0179", status: "better" },
        { measure: "Path generation (P95)", before: "37.1s", result: "39.2s", status: "worse" },
        { measure: "Eval pass rate", before: "20 / 21", result: "20 / 21", status: "measured" },
      ],
      footnote: "From evals/baselines/latency-after.md in the repository.",
    },
    decisions: [
      {
        title: "The landing page is the product",
        body: "There is no separate /coach route. Splitting them meant anyone who started a session lost the page explaining what was about to happen, so the two now share one URL and the fold still arrives as server-rendered HTML.",
      },
      {
        title: "A strong résumé is allowed to come back quiet",
        body: "A tool that always finds ten problems is decorative, not thorough. A harsher bar for senior résumés means more things count if they’re wrong, not that something must be found.",
      },
      {
        title: "Links are chosen, not generated",
        body: "A model asked for a URL will confidently produce one that never existed. Hachi picks from a hard-coded registry by id, and a CI check fails if any link in it dies.",
      },
      {
        title: "Every cost has a ceiling",
        body: "It’s a public demo that spends real money, so it has rate limits per IP, a daily dollar budget and two invisible bot checks. They fail closed on bots and open when a provider is down.",
      },
      {
        title: "Measurement without a third-party pixel",
        body: "The privacy page promises no trackers, so the funnel is logged first-party, one line per step, with no résumé text and no message content.",
      },
    ],
    limits: [
      "The landing-page personas are structured assumptions, not research; the first public post is the test.",
      "Per-session caps can be rotated by a determined user. The per-IP limits and the daily budget are what actually bound abuse.",
      "Path generation got slightly slower at P95 in the latency pass, while everything else got faster.",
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
