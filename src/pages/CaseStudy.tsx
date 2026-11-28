import { Link, Navigate, useParams } from "react-router-dom";

import Bye from "@/components/v3/Bye";
import Nav from "@/components/v3/Nav";
import SEO from "@/components/SEO";
import { caseStudyBySlug } from "@/lib/caseStudies";
import { caseStudyMeta } from "@/lib/caseStudyMeta";
import { HOME, caseStudyPath } from "@/lib/site";
import { workCards } from "@/lib/work";

const pad = (n: number) => String(n).padStart(2, "0");

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2";

/** A body row on the rule: the heading left of it, the content right of it. */
const Row = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="grid gap-4 border-t border-v3-hairline py-10 md:grid-cols-2 md:gap-0 md:py-14">
    <h2 className="text-[clamp(22px,2vw,30px)] font-normal leading-tight tracking-[-0.025em] md:pr-[var(--v3-gutter)] md:text-right">
      {title}
    </h2>
    <div className="max-w-[62ch] text-[17px] leading-relaxed md:pl-[var(--v3-gutter)]">{children}</div>
  </section>
);

/**
 * /case-studies/:slug: one Internshala case study (docs/redesign-plan.md).
 * A light "evidence" page hung on Evenkeel's vertical rule, with a 60-second summary up top
 * for readers who stop there, and a dark hand-off to the next case study at the end.
 */
const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudyBySlug.get(slug) : undefined;
  const card = workCards.find((c) => c.slug === slug);
  const meta = slug ? caseStudyMeta[slug] : undefined;
  if (!study || !card || !meta) return <Navigate to="/404" replace />;

  const index = workCards.indexOf(card);
  const next = workCards[(index + 1) % workCards.length];
  const nextStudy = caseStudyBySlug.get(next.slug);

  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-ink">
      <SEO
        title={`${study.title} | Harsh Deep Singh`}
        description={study.preview}
        path={caseStudyPath(study.slug)}
        image={`/og/${study.slug}.png`}
        type="article"
      />
      <Nav home={HOME} solid />

      <main>
        {/* Header */}
        <header className="px-[var(--v3-gutter)] pb-12 pt-28 md:pt-32">
          <a href={`${HOME}#work`} className={`text-[15px] text-v3-label transition-colors hover:text-v3-ink ${focus}`}>
            &larr; Selected work
          </a>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-0">
            <div className="md:border-r md:border-v3-ink md:pr-[var(--v3-gutter)]">
              <p className="text-[13px] text-v3-label">
                Case study {pad(index + 1)} / {pad(workCards.length)} &nbsp;·&nbsp; {study.category}
              </p>
              <h1 className="mt-5 text-[clamp(36px,4.4vw,72px)] font-normal leading-[1] tracking-[-0.045em]">
                {study.title}
              </h1>
              <p className="mt-6 max-w-[48ch] text-[18px] leading-snug text-v3-label">{study.preview}</p>
            </div>

            <div className="flex flex-col justify-end md:pl-[var(--v3-gutter)]">
              {card.stat.before && (
                <span className="relative w-fit text-[clamp(24px,2.2vw,34px)] tabular-nums tracking-[-0.02em] text-v3-label">
                  {card.stat.before}
                  <span
                    aria-hidden
                    className="absolute inset-x-[-0.1em] top-[55%] h-[0.075em] -translate-y-1/2 bg-v3-red"
                  />
                  <span className="sr-only"> before, now</span>
                </span>
              )}
              <span className="block text-[clamp(80px,10vw,168px)] font-medium tabular-nums leading-[0.88] tracking-[-0.055em] text-v3-violet">
                {card.stat.after}
              </span>
              <span className="mt-2 text-[16px] text-v3-label">{card.stat.label}</span>
              <p className="mt-8 border-l-2 border-v3-violet pl-3 text-[19px] leading-snug">
                <span className="block text-[12px] uppercase tracking-[0.08em] text-v3-label">The call</span>
                {card.call}
              </p>
            </div>
          </div>
        </header>

        {/* In 60 seconds */}
        <section aria-labelledby="tldr-title" className="px-[var(--v3-gutter)]">
          <div className="rounded-[24px] bg-v3-sheet p-6 md:p-9">
            <h2 id="tldr-title" className="text-[13px] uppercase tracking-[0.08em] text-v3-label">
              In 60 seconds
            </h2>
            <dl className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-4">
              <div>
                <dt className="text-[13px] text-v3-label">My role</dt>
                <dd className="mt-1 text-[16px] leading-snug">{meta.role}</dd>
                {meta.when && (
                  <>
                    <dt className="mt-4 text-[13px] text-v3-label">When</dt>
                    <dd className="mt-1 text-[16px] leading-snug">{meta.when}</dd>
                  </>
                )}
              </div>
              <div>
                <dt className="text-[13px] text-v3-label">The problem</dt>
                <dd className="mt-1 text-[16px] leading-snug">{meta.problem}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-v3-label">The call</dt>
                <dd className="mt-1 text-[16px] leading-snug">{card.call}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-v3-label">The result</dt>
                <dd className="mt-1">
                  <ul className="flex flex-col gap-1.5 text-[16px] leading-snug">
                    {study.impact.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="text-v3-violet">&rarr;</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* The full story, on the rule */}
        <div className="relative mt-16 px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)]">
          <span aria-hidden className="absolute bottom-[clamp(72px,12vh,140px)] left-1/2 top-0 hidden w-px bg-v3-ink md:block" />

          <Row title="Context">
            <p>{study.context}</p>
          </Row>
          <Row title="The problem">
            <p>{study.problem}</p>
          </Row>
          <Row title="Why it was hard">
            <p>{study.whyHard}</p>
          </Row>
          <Row title="What I did">
            <ol className="flex flex-col gap-4">
              {study.whatIDid.map((step, i) => (
                <li key={step} className="grid grid-cols-[2.2rem_1fr]">
                  <span className="pt-0.5 text-[13px] tabular-nums text-v3-label">{pad(i + 1)}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Row>
          <Row title="The solution">
            <p>{study.solution}</p>
          </Row>
          <Row title="Impact">
            <ul>
              {study.impact.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-v3-hairline py-3 text-[18px] leading-snug first:pt-0 last:border-b-0"
                >
                  <span aria-hidden className="text-v3-violet">&rarr;</span>
                  {item}
                </li>
              ))}
            </ul>
          </Row>
          {study.learnings.length > 0 && (
            <Row title="What I’d do differently">
              <ol className="flex flex-col gap-3">
                {study.learnings.map((lesson, i) => (
                  <li key={lesson} className="rounded-[16px] bg-v3-sheet p-5">
                    <span className="text-[13px] tabular-nums text-v3-red">{pad(i + 1)}</span>
                    <p className="mt-1">{lesson}</p>
                  </li>
                ))}
              </ol>
            </Row>
          )}
        </div>

        {/* Next */}
        <section className="bg-v3-stage px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-mist">
          <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">Next case study</p>
          <Link
            to={caseStudyPath(next.slug)}
            className="group mt-4 inline-flex max-w-[22ch] items-baseline gap-4 text-[clamp(44px,6.4vw,104px)] font-medium leading-[0.95] tracking-[-0.05em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage"
          >
            <span>
              {next.title}
              <span aria-hidden className="ml-3 inline-block text-v3-violet transition-transform group-hover:translate-x-3">
                &rarr;
              </span>
            </span>
          </Link>
          {nextStudy && <p className="mt-4 max-w-[52ch] text-[17px] text-v3-dim">{nextStudy.preview}</p>}
          <a
            href={`${HOME}#work`}
            className="mt-12 inline-block text-[15px] text-v3-dim transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage"
          >
            &larr; All selected work
          </a>
        </section>
      </main>
      <Bye home={HOME} />
    </div>
  );
};

export default CaseStudy;
