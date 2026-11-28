import { motion, useReducedMotion } from "framer-motion";
import { Link, Navigate, useParams } from "react-router-dom";

import FlowRing from "@/components/v3/lab/FlowRing";
import ResultsLedger from "@/components/v3/lab/ResultsLedger";
import Bye from "@/components/v3/Bye";
import Nav from "@/components/v3/Nav";
import SEO from "@/components/SEO";
import { labProjectBySlug, labProjects } from "@/lib/lab";
import { HOME } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const focusDark =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage";

const SectionHead = ({ title, intro }: { title: string; intro?: string }) => (
  <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
    <h2 className="text-[clamp(32px,3.8vw,60px)] font-normal leading-[1] tracking-[-0.04em] md:pr-[var(--v3-gutter)]">
      {title}
    </h2>
    {intro && (
      <p className="max-w-[44ch] text-[15px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
        {intro}
      </p>
    )}
  </div>
);

/**
 * /lab/:slug: one AI project (docs/redesign-plan.md, P4).
 * Dark for the voice (hero, rule, how it works), light for the evidence (features, results,
 * decisions, limits), dark again to hand off to the next project.
 */
const LabProject = () => {
  const { slug } = useParams<{ slug: string }>();
  const reduce = useReducedMotion();
  const project = slug ? labProjectBySlug.get(slug as "hachi" | "gist") : undefined;
  if (!project) return <Navigate to="/404" replace />;

  const next = labProjects[(labProjects.indexOf(project) + 1) % labProjects.length];
  const [lead, ...moreImages] = project.images;

  return (
    <div className="min-h-screen bg-v3-stage font-grotesk">
      <SEO
        title={`${project.name}: ${project.tagline} | Harsh Deep Singh`}
        description={project.summary}
        path={`/lab/${project.slug}`}
        image={`/og/lab-${project.slug}.png`}
        type="article"
      />
      <Nav home={HOME} />

      <main>
        {/* Hero */}
        <section className="px-[var(--v3-gutter)] pb-[clamp(56px,9vh,112px)] pt-28 text-v3-mist md:pt-32">
          <Link to={`${HOME}#lab`} className={`text-[15px] text-v3-dim transition-colors hover:text-white ${focusDark}`}>
            &larr; AI lab
          </Link>
          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-[13px] text-v3-dim">
                AI product &nbsp;·&nbsp; {project.year} &nbsp;·&nbsp; Solo build
              </p>
              <h1 className="mt-4 text-[clamp(80px,13vw,220px)] font-medium leading-[0.85] tracking-[-0.06em] text-white">
                {project.name}
                <span className="text-v3-violet">.</span>
              </h1>
            </div>
            <div className="flex flex-col justify-end md:col-span-5">
              <p className="text-[clamp(20px,1.8vw,26px)] leading-[1.25] tracking-[-0.015em] text-white">
                {project.tagline}
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-v3-dim">{project.summary}</p>
              <p className="mt-3 text-[14px] text-v3-mist">{project.credit}</p>
              {project.note && (
                <p className="mt-4 border-l-2 border-v3-violet pl-3 text-[14px] leading-snug text-v3-mist">
                  {project.note}
                </p>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className={`rounded-full bg-v3-violet px-5 py-2.5 font-medium text-white transition-transform hover:-translate-y-0.5 ${focusDark}`}
                >
                  Try the live demo <span aria-hidden>&#8599;</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className={`text-v3-dim transition-colors hover:text-white ${focusDark}`}
                >
                  Read the code on GitHub <span aria-hidden>&#8599;</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <ul className="mt-12 flex flex-wrap gap-2 border-t border-v3-mist/15 pt-6" aria-label="Built with">
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-v3-mist/20 px-3 py-1 text-[13px] text-v3-mist">
                {item}
              </li>
            ))}
          </ul>

          <motion.figure
            className="mt-12 overflow-hidden rounded-[24px] bg-v3-card"
            initial={reduce ? false : { clipPath: "circle(10% at 50% 50%)" }}
            whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <img
              src={lead.src}
              alt={lead.alt}
              width={lead.width}
              height={lead.height}
              className="h-auto w-full"
            />
          </motion.figure>
        </section>

        {/* The rule */}
        <section className="px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-mist">
          <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">The rule it&rsquo;s built on</p>
          <p className="mt-5 max-w-[16ch] text-[clamp(44px,6.4vw,108px)] font-normal leading-[0.98] tracking-[-0.045em] text-white">
            {project.rule.title.replace(/\.$/, "")}
            <span className="text-v3-violet">.</span>
          </p>
          <p className="mt-8 max-w-[60ch] text-[clamp(17px,1.4vw,20px)] leading-relaxed text-v3-mist md:ml-[50%]">
            {project.rule.body}
          </p>
          <dl className="mt-14 grid gap-8 border-t border-v3-mist/15 pt-8 md:grid-cols-3">
            {project.proof.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd className="text-[clamp(44px,5vw,80px)] font-medium tabular-nums leading-none tracking-[-0.045em] text-white">
                  {item.value}
                </dd>
                <dd className="mt-2 text-[15px] text-v3-dim">{item.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <FlowRing flow={project.flow} />

        {/* What it does */}
        <section className="bg-v3-paper px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-ink">
          <SectionHead title="What it does" />
          <ul className="mt-12 grid gap-x-[var(--v3-gutter)] md:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, i) => (
              <li key={feature.title} className="border-t border-v3-hairline py-6">
                <p className="text-[13px] tabular-nums text-v3-label">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-[22px] font-normal leading-tight tracking-[-0.02em]">{feature.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-v3-label">{feature.body}</p>
              </li>
            ))}
          </ul>
          {moreImages.length > 0 && (
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              {moreImages.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-[20px] border border-v3-hairline bg-v3-sheet">
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </div>
          )}
        </section>

        <ResultsLedger results={project.results} />

        {/* Decisions */}
        <section className="bg-v3-paper px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)] text-v3-ink">
          <SectionHead title="Calls I made" intro="The product decisions behind it, and why." />
          <ol className="mt-12">
            {project.decisions.map((decision, i) => (
              <li
                key={decision.title}
                className="grid gap-3 border-t border-v3-hairline py-7 md:grid-cols-2 md:gap-0"
              >
                <h3 className="flex gap-4 text-[clamp(20px,1.8vw,26px)] font-normal leading-tight tracking-[-0.02em] md:pr-[var(--v3-gutter)]">
                  <span className="pt-1 text-[13px] tabular-nums text-v3-label">{String(i + 1).padStart(2, "0")}</span>
                  {decision.title}
                </h3>
                <p className="max-w-[58ch] text-[16px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
                  {decision.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Limits */}
        <section className="bg-v3-sheet px-[var(--v3-gutter)] py-[clamp(64px,10vh,120px)] text-v3-ink">
          <SectionHead title="Where it falls short" intro="Written down in the repository, not hidden." />
          <ul className="mt-10 grid gap-x-[var(--v3-gutter)] md:grid-cols-3">
            {project.limits.map((limit) => (
              <li key={limit} className="border-t border-v3-ink/15 py-5 text-[16px] leading-relaxed">
                {limit}
              </li>
            ))}
          </ul>
        </section>

        {/* Next */}
        <section className="px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-mist">
          <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">Next in the AI lab</p>
          <Link
            to={`/lab/${next.slug}`}
            className={`group mt-4 inline-flex items-baseline gap-4 text-[clamp(64px,11vw,180px)] font-medium leading-[0.9] tracking-[-0.06em] text-white ${focusDark}`}
          >
            {next.name}
            <span aria-hidden className="text-v3-violet transition-transform group-hover:translate-x-3">
              &rarr;
            </span>
          </Link>
          <p className="mt-4 max-w-[48ch] text-[17px] text-v3-dim">{next.tagline}</p>
          <Link
            to={HOME}
            className={`mt-12 inline-block text-[15px] text-v3-dim transition-colors hover:text-white ${focusDark}`}
          >
            &larr; Back to the homepage
          </Link>
        </section>
      </main>
      <Bye home={HOME} />
    </div>
  );
};

export default LabProject;
