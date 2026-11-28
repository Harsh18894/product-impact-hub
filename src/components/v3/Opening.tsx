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
 * A giant "Harsh" whose full stop is the round portrait: the face makes it read as a name.
 * The lead line carries the full name and the proof.
 * The static layout is the finished state; motion only plays the entrance and a light scroll drift.
 */
const Opening = () => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const dotScale = useTransform(scrollYProgress, [0, 1], [1, 0.72]);
  const dotY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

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
      {/* Lead: who, what level, one sentence of proof, two ways in. */}
      <div className="grid gap-8 md:grid-cols-12">
        <motion.div {...rise(0.15)} className="md:col-span-6 lg:col-span-5">
          <p className="text-sm tracking-wide text-v3-dim">
            Senior Product Manager &nbsp;·&nbsp; 0&rarr;1, monetization &amp; AI products
          </p>
          <p className="mt-5 max-w-[34ch] text-[clamp(20px,1.75vw,26px)] font-normal leading-[1.3] tracking-[-0.01em]">
            I&rsquo;m Harsh Deep Singh. I took a product that had already failed once to{" "}
            <span className="whitespace-nowrap text-white">₹1&ndash;2&nbsp;crore a month</span> in sales. When it was
            shut down, I built the AI‑led product that replaced it.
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

      {/* The giant word. Its full stop is the portrait. */}
      <motion.h1
        id="opening-title"
        style={reduce ? undefined : { y: wordY }}
        className="mt-auto flex items-baseline whitespace-nowrap pt-10 font-display font-extrabold leading-[0.8] tracking-[-0.045em] text-[clamp(84px,min(29vw,46svh),540px)]"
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
        <motion.span
          aria-hidden
          style={reduce ? undefined : { scale: dotScale, y: dotY }}
          className="relative ml-[0.035em] inline-block h-[0.66em] w-[0.66em] shrink-0 origin-bottom-left"
        >
          <motion.span
            className="block h-full w-full overflow-hidden rounded-full bg-v3-card"
            initial={reduce ? false : { scale: 0.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
          >
            <img
              src="/portrait-circle.webp"
              alt=""
              width={720}
              height={720}
              className="h-full w-full object-cover"
            />
          </motion.span>
          {/* Onda's small violet satellite dot. */}
          <motion.span
            className="absolute bottom-[0.01em] -right-[0.11em] block h-[0.075em] w-[0.075em] rounded-full bg-v3-violet"
            initial={reduce ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: EASE }}
          />
        </motion.span>
      </motion.h1>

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
