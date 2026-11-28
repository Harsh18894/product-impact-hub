import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { wrongCalls, type WrongCall } from "@/lib/calls";
import { caseStudyPath } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
};

const Sheet = ({ item, index }: { item: WrongCall; index: number }) => (
  <article
    className={`grid gap-8 rounded-[24px] border border-v3-hairline p-6 md:grid-cols-2 md:gap-0 md:p-10 ${
      index % 2 === 0 ? "bg-v3-paper" : "bg-v3-sheet"
    }`}
  >
    <div className="md:border-r md:border-v3-ink md:pr-[var(--v3-gutter)]">
      <p className="text-[13px] tabular-nums text-v3-label">
        {pad(index + 1)} / {pad(wrongCalls.length)}
      </p>
      <h3 className="mt-4 text-[clamp(28px,3vw,46px)] font-normal leading-[1.02] tracking-[-0.035em]">
        {item.call}
      </h3>
    </div>
    <div className="flex flex-col gap-6 md:pl-[var(--v3-gutter)]">
      <div>
        <p className="text-[12px] uppercase tracking-[0.08em] text-v3-label">What happened</p>
        <p className="mt-2 text-[16px] leading-relaxed">{item.happened}</p>
      </div>
      <div className="border-l-2 border-v3-violet pl-3">
        <p className="text-[12px] uppercase tracking-[0.08em] text-v3-label">What I do now</p>
        <p className="mt-1 text-[17px] leading-snug text-v3-violet">{item.now}</p>
      </div>
      <Link
        to={caseStudyPath(item.slug)}
        className="group mt-auto inline-flex w-fit items-center gap-1.5 text-[14px] text-v3-label transition-colors hover:text-v3-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2"
      >
        From the {item.product} case study
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
          &rarr;
        </span>
      </Link>
    </div>
  </article>
);

/** A sheet that sticks near the top and shrinks a little as the next one slides over it. */
const StackedSheet = ({
  item,
  index,
  progress,
}: {
  item: WrongCall;
  index: number;
  progress: MotionValue<number>;
}) => {
  const total = wrongCalls.length;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.03]);
  return (
    <div className="sticky" style={{ top: `${96 + index * 16}px` }}>
      <motion.div style={{ scale }} className="origin-top shadow-[0_-12px_40px_rgb(0_0_0/0.06)] rounded-[24px]">
        <Sheet item={item} index={index} />
      </motion.div>
    </div>
  );
};

/**
 * 08 · Calls I got wrong (light sheet, after Evenkeel's stacking review sheets).
 * Desktop with motion: the sheets stick and stack. Phones and reduced motion: a plain list.
 */
const WrongCalls = () => {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 900px)");
  const stacked = wide && !reduce;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      id="wrong"
      aria-labelledby="wrong-title"
      className="scroll-mt-20 bg-v3-paper px-[var(--v3-gutter)] py-[clamp(88px,14vh,180px)] font-grotesk text-v3-ink"
    >
      <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
        <h2
          id="wrong-title"
          className="text-[clamp(36px,4.6vw,72px)] font-normal leading-[0.98] tracking-[-0.04em] md:pr-[var(--v3-gutter)] md:text-right"
        >
          Calls I got wrong
        </h2>
        <p className="max-w-[42ch] text-[15px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
          Not every decision in the ledger was a good one. These are the ones that changed how I
          work.
        </p>
      </div>

      <div ref={ref} className={`mt-12 flex flex-col ${stacked ? "gap-[22vh] pb-[10vh]" : "gap-4"}`}>
        {wrongCalls.map((item, i) =>
          stacked ? (
            <StackedSheet key={item.call} item={item} index={i} progress={scrollYProgress} />
          ) : (
            <Sheet key={item.call} item={item} index={i} />
          ),
        )}
      </div>
    </section>
  );
};

export default WrongCalls;
