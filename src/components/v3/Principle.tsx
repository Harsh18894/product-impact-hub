import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { principle } from "@/lib/calls";

const EASE = [0.22, 1, 0.36, 1] as const;

// Each line steps further right on wide screens, the way Evenkeel staggers its quote.
const indents = ["md:pl-0", "md:pl-[8%]", "md:pl-[16%]", "md:pl-[24%]", "md:pl-[32%]"];

/** One line that thickens from light to medium as it reaches the reading line. */
const Line = ({ text, index, last }: { text: string; index: number; last: boolean }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.5"] });
  const weight = useTransform(scrollYProgress, [0, 1], [300, 560]);
  const color = useTransform(scrollYProgress, [0, 1], ["rgb(11 11 11 / 0.35)", "rgb(11 11 11 / 1)"]);

  return (
    <motion.span
      ref={ref}
      className={`block ${indents[index] ?? ""}`}
      style={reduce ? { fontWeight: 560 } : { fontWeight: weight, color }}
    >
      {text}
      {last && (
        <motion.span
          className="inline-block text-v3-red"
          initial={reduce ? false : { scale: 0, y: "-0.3em" }}
          whileInView={{ scale: 1, y: "0em" }}
          viewport={{ once: true, margin: "0px 0px -35% 0px" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          .
        </motion.span>
      )}
    </motion.span>
  );
};

/** 09 · Principle (light sheet, after Evenkeel's staggered closing quote). */
const Principle = () => (
  <section
    aria-label="Principle"
    className="bg-v3-paper px-[var(--v3-gutter)] pb-[clamp(96px,16vh,200px)] pt-[clamp(48px,8vh,96px)] font-grotesk text-v3-ink"
  >
    <p className="text-[13px] uppercase tracking-[0.08em] text-v3-label">The rule I work by</p>
    <blockquote className="mt-6 text-[clamp(34px,6.6vw,112px)] leading-[1] tracking-[-0.045em]">
      {principle.map((line, i) => (
        <Line key={line} text={line} index={i} last={i === principle.length - 1} />
      ))}
    </blockquote>
  </section>
);

export default Principle;
