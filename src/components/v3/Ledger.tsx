import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import { ledgerRows } from "@/lib/ledger";
import { caseStudyPath } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * 04 · The ledger (light "evidence" sheet, after Evenkeel's service ledger and Halyard's strike).
 * Left of the rule: the measure and the old value, struck through with red tape.
 * Right of the rule: the new value in violet and the case study it came from.
 * Each row links to that case study. The finished (struck) state is the static layout.
 */
const Ledger = () => {
  const reduce = useReducedMotion();

  const inView = (delay = 0) =>
    reduce
      ? {}
      : {
          viewport: { once: true, margin: "-12% 0px" },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="ledger"
      aria-labelledby="ledger-title"
      className="scroll-mt-20 bg-v3-paper px-[var(--v3-gutter)] pb-[clamp(88px,14vh,180px)] font-grotesk text-v3-ink"
    >
      <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
        <h2
          id="ledger-title"
          className="text-[clamp(36px,4.6vw,72px)] font-normal leading-[0.98] tracking-[-0.04em] md:pr-[var(--v3-gutter)] md:text-right"
        >
          The ledger
        </h2>
        <p className="max-w-[40ch] text-[15px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
          Before and after, from the products I owned at Internshala. Each row opens the case
          study behind it.
        </p>
      </div>

      {/* Column heads, desktop only. */}
      <div
        aria-hidden
        className="mt-14 hidden grid-cols-2 pb-3 text-xs uppercase tracking-[0.08em] text-v3-label md:grid"
      >
        <div className="grid grid-cols-[1fr_auto] pr-[var(--v3-gutter)]">
          <span>Measure</span>
          <span>Before</span>
        </div>
        <div className="grid grid-cols-[auto_1fr] gap-10 pl-[var(--v3-gutter)]">
          <span>After</span>
          <span className="text-right">Where</span>
        </div>
      </div>

      <ul className="relative mt-8 md:mt-0">
        {/* The rule runs the height of the ledger on desktop. */}
        <span aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-v3-ink md:block" />

        {ledgerRows.map((row, i) => (
          <li key={row.measure} className="relative">
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px origin-left bg-v3-hairline"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              {...inView(i * 0.06)}
            />
            <Link
              to={caseStudyPath(row.slug)}
              aria-label={`${row.measure}: from ${row.before} to ${row.after}. ${row.product} case study.`}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 transition-colors hover:bg-v3-sheet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-v3-violet md:grid-cols-2 md:gap-0 md:py-7"
            >
              {/* Left of the rule: measure + struck "before". */}
              <span className="col-span-2 grid grid-cols-[1fr_auto] items-baseline gap-4 md:col-span-1 md:pr-[var(--v3-gutter)]">
                <span className="text-[15px] md:text-[17px]">{row.measure}</span>
                <span className="relative text-[clamp(22px,2.2vw,34px)] tabular-nums tracking-[-0.02em] text-v3-label">
                  {row.before}
                  <motion.span
                    aria-hidden
                    className="absolute inset-x-[-0.1em] top-[55%] h-[0.075em] origin-left -translate-y-1/2 bg-v3-red"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    {...inView(0.25 + i * 0.06)}
                  />
                </span>
              </span>

              {/* Right of the rule: "after" + where it happened. */}
              <span className="col-span-2 grid grid-cols-[auto_1fr] items-baseline gap-4 md:col-span-1 md:gap-10 md:pl-[var(--v3-gutter)]">
                <motion.span
                  className="text-[clamp(34px,3.6vw,56px)] font-medium tabular-nums leading-none tracking-[-0.035em] text-v3-violet"
                  initial={reduce ? false : { x: -24, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  {...inView(0.45 + i * 0.06)}
                >
                  <span aria-hidden className="mr-2 text-[0.5em] text-v3-ink">
                    &rarr;
                  </span>
                  {row.after}
                </motion.span>
                <span className="text-right text-[13px] text-v3-label transition-colors group-hover:text-v3-ink md:text-[15px]">
                  {row.product}
                  <span
                    aria-hidden
                    className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
        <li aria-hidden className="h-px bg-v3-hairline" />
      </ul>
    </section>
  );
};

export default Ledger;
