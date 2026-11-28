import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

// The statement, split the way Evenkeel hangs type on its rule: "left" lines end at the rule,
// "right" lines start from it.
const lines: { text: string; side: "left" | "right" }[] = [
  { text: "I find what", side: "left" },
  { text: "the data was", side: "right" },
  { text: "already", side: "left" },
  { text: "telling us", side: "right" },
];

const LEAD =
  "Most of my work has been one move, repeated. Read what learners are already doing, reframe the product around it, then ship the smallest version that proves it. Six years of that, in numbers:";

const index = [
  { label: "The ledger", href: "#ledger" },
  { label: "Selected work", href: "#work" },
  { label: "AI lab", href: "#lab" },
  { label: "About", href: "#about" },
];

const Word = ({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
};

/**
 * 03 · Statement (light "evidence" sheet, after Evenkeel's opening and Onda's statement).
 * Desktop: a vertical rule down the middle; lines slide out from it on arrival.
 * Phone: the rule moves to the left edge and every line starts from it.
 */
const Statement = () => {
  const reduce = useReducedMotion();
  const leadRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: leadRef,
    offset: ["start 0.9", "end 0.55"],
  });
  const words = LEAD.split(" ");

  return (
    <section
      aria-labelledby="statement-title"
      className="relative bg-v3-paper px-[var(--v3-gutter)] py-[clamp(88px,14vh,180px)] font-grotesk text-v3-ink"
    >
      <div className="relative">
        {/* The rule. Left edge on phones, centre from md. */}
        <motion.span
          aria-hidden
          className="absolute bottom-0 left-0 top-0 w-px origin-top bg-v3-ink md:left-1/2"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        />

        <h2
          id="statement-title"
          className="text-[clamp(44px,7.4vw,124px)] font-normal leading-[0.98] tracking-[-0.045em]"
        >
          {lines.map((line, i) => {
            const fromLeft = line.side === "left";
            return (
              <span
                key={line.text}
                className={`-mb-[0.14em] block overflow-hidden pb-[0.14em] pl-5 md:w-1/2 md:pl-0 ${
                  fromLeft ? "md:pr-[0.22em] md:text-right" : "md:ml-[50%] md:pl-[0.22em]"
                }`}
              >
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { x: fromLeft ? "40%" : "-40%", opacity: 0 }}
                  whileInView={{ x: "0%", opacity: 1 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.12, ease: EASE }}
                >
                  {line.text}
                  {i === lines.length - 1 && <span className="text-v3-violet">.</span>}
                </motion.span>
              </span>
            );
          })}
        </h2>

        <div className="mt-[clamp(56px,9vh,112px)] grid gap-10 pl-5 md:grid-cols-2 md:gap-0 md:pl-0">
          {/* Onda's index of links into the page, set left of the rule. */}
          <nav aria-label="On this page" className="order-2 md:order-1 md:pr-[var(--v3-gutter)]">
            <ul className="flex flex-col gap-2 text-[15px] md:items-end">
              {index.map((item, i) => (
                <li key={item.href} className="flex items-baseline gap-3">
                  <span className="text-xs tabular-nums text-v3-label">0{i + 1}</span>
                  <a
                    href={item.href}
                    className="border-b border-transparent transition-colors hover:border-v3-violet hover:text-v3-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p
            ref={leadRef}
            className="order-1 max-w-[38ch] text-[clamp(20px,1.9vw,28px)] leading-[1.3] tracking-[-0.015em] md:order-2 md:pl-[var(--v3-gutter)]"
          >
            {reduce
              ? LEAD
              : words.map((word, i) => (
                  <Word
                    key={`${word}-${i}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[i / words.length, (i + 1) / words.length]}
                  />
                ))}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Statement;
