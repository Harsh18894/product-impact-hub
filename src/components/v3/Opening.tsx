import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const facts = [
  { label: "In edtech", value: "9 years, 6 in product" },
  { label: "Product lines owned", value: "~60% of company revenue" },
  { label: "AI builds", value: "Hachi · Gist" },
  { label: "Based in", value: "Gurugram, India" },
];

/**
 * 02 · Opening (dark "voice" stage, after Onda's first screen).
 * "Meet" over a giant "Harsh." with a violet full stop, the lead line with the proof, and the
 * round portrait set opposite the lead (top right on desktop, above it on phones).
 * The static layout is the finished state; motion only plays the entrance and a light scroll drift.
 */
const Opening = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  // The portrait drifts up a little faster than the page, so it separates from the lead.
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="opening-title"
      className="relative flex min-h-[86svh] flex-col md:min-h-[100svh] overflow-hidden bg-v3-stage px-[var(--v3-gutter)] pb-6 pt-24 font-grotesk text-v3-mist md:pt-28"
    >
      {/* Lead: who, what level, one sentence of proof, two ways in. Portrait opposite it. */}
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <motion.figure
          style={reduce ? undefined : { y: portraitY }}
          className="order-first md:order-last md:col-span-5 md:col-start-8 md:justify-self-end"
        >
          <motion.span
            className="block h-[88px] w-[88px] overflow-hidden rounded-full bg-v3-card ring-1 ring-v3-mist/10 md:h-[clamp(180px,32svh,320px)] md:w-[clamp(180px,32svh,320px)]"
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          >
            <img
              src="/portrait-circle.webp"
              alt="Harsh Deep Singh"
              width={720}
              height={720}
              className="h-full w-full object-cover"
            />
          </motion.span>
        </motion.figure>

        <motion.div {...rise(0.15)} className="md:col-span-6 md:row-start-1 lg:col-span-5">
          <p className="text-sm tracking-wide text-v3-dim">
            Senior Product Manager &nbsp;·&nbsp; 0&rarr;1, monetization &amp; AI products
          </p>
          <p className="mt-5 max-w-[34ch] text-[clamp(20px,1.75vw,26px)] font-normal leading-[1.3] tracking-[-0.01em]">
            I took a product that had already failed once to a peak of{" "}
            <span className="whitespace-nowrap text-white">₹2&nbsp;crore a month</span> in sales. When it was shut
            down, I built the AI‑led product that replaced it.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px]">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 border-b border-v3-mist/60 pb-0.5 transition-colors hover:border-v3-violet hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-4 focus-visible:ring-offset-v3-stage"
            >
              See the work
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
            <a
              href="/harsh-deep-singh-resume.pdf"
              download
              className="inline-flex items-center gap-2 text-v3-dim transition-colors hover:text-v3-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-4 focus-visible:ring-offset-v3-stage"
            >
              Download résumé <span aria-hidden>&darr;</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* "Meet" over the giant name, so the two read as one line: Meet Harsh. */}
      <motion.div className="mt-auto pt-10" style={reduce ? undefined : { y: wordY }}>
        <span aria-hidden className="-mb-[0.3em] block overflow-hidden pb-[0.04em] font-display font-extrabold leading-[0.9] tracking-[-0.03em] text-v3-dim text-[clamp(30px,min(8vw,8svh),96px)]">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            Meet
          </motion.span>
        </span>
        <h1
          id="opening-title"
          className="flex items-baseline whitespace-nowrap font-display font-extrabold leading-[0.8] tracking-[-0.045em] text-[clamp(96px,min(36vw,40svh),560px)]"
        >
          <span className="sr-only">Harsh Deep Singh, Senior Product Manager</span>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.02em] pt-[0.06em]">
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1, delay: 0.05, ease: EASE }}
            >
              Harsh
            </motion.span>
          </span>
          {/* The full stop: a violet dot that drops in once the word has risen. */}
          <motion.span
            aria-hidden
            className="ml-[0.04em] inline-block h-[0.16em] w-[0.16em] shrink-0 rounded-full bg-v3-violet"
            initial={reduce ? false : { y: "-1.6em", opacity: 0 }}
            animate={{ y: "0em", opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.75 }}
          />
        </h1>
      </motion.div>

      {/* Evenkeel-style caption row on a hairline. */}
      <motion.dl
        {...rise(0.9)}
        className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-v3-mist/15 pt-4 text-[13px] md:grid-cols-4"
      >
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-v3-dim">{fact.label}</dt>
            <dd className="mt-0.5 text-v3-mist">{fact.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
};

export default Opening;
