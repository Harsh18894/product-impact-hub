import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import BundleIcon, { type BundleIconName } from "@/components/v3/BundleIcons";
import { labProjects } from "@/lib/lab";
import { caseStudyPath } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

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

interface CardData {
  key: string;
  kicker: string;
  name: string;
  tagline: string;
  rule: string;
  proof: { value: string; label: string }[];
  primary: { label: string; to: string };
  external?: { label: string; href: string }[];
  visual: ReactNode;
}

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-card";

// Onda opens each card's picture from a circle as it arrives.
const Shot = ({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="h-full overflow-hidden rounded-[18px] bg-v3-stage"
      initial={reduce ? false : { clipPath: "circle(8% at 50% 50%)" }}
      whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 1.1, ease: EASE }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-left-top"
      />
    </motion.div>
  );
};

// Career Launchpad has no public screenshots, so its visual is the bundle itself:
// four equal tiles, each with a line drawing of what that part of the programme does.
// None is highlighted: no single feature led.
const bundle: { label: string; icon: BundleIconName }[] = [
  { label: "AI mock interviews", icon: "interview" },
  { label: "Résumé analysis", icon: "resume" },
  { label: "Job matching", icon: "match" },
  { label: "Project-based learning", icon: "project" },
];

const Bundle = () => (
  <div className="grid h-full min-h-[260px] grid-cols-2 gap-3 rounded-[18px] bg-v3-stage p-3">
    {bundle.map((tile) => (
      <div
        key={tile.label}
        className="flex flex-col justify-between gap-4 rounded-[14px] bg-v3-card p-4 text-[clamp(17px,1.6vw,24px)] leading-tight tracking-[-0.02em] text-v3-mist"
      >
        <BundleIcon name={tile.icon} />
        {tile.label}
      </div>
    ))}
  </div>
);

const cards: CardData[] = [
  ...labProjects.map((p, i) => ({
    key: p.slug,
    kicker: `0${i + 1} · AI product · ${p.year} · Solo build`,
    name: p.name,
    tagline: p.tagline,
    rule: p.rule.title,
    proof: p.proof,
    primary: { label: `How ${p.name} was built`, to: `/lab/${p.slug}` },
    external: [
      { label: "Live demo", href: p.demo },
      { label: "GitHub", href: p.repo },
    ],
    visual: <Shot {...p.images[0]} />,
  })),
  {
    key: "launchpad-ai",
    kicker: "03 · Shipped at Internshala",
    name: "Career Launchpad AI",
    tagline:
      "AI mock interviews, résumé analysis, job matching and project-based learning, bundled into one ₹2,999 programme.",
    rule: "I sat 100+ AI interviews myself before choosing a vendor.",
    proof: [
      { value: "+40%", label: "weekly active learners" },
      { value: "33%", label: "use two or more AI features" },
      { value: "$0.9–1", label: "per AI interview, against a $3–4 budget" },
    ],
    primary: { label: "Read the case study", to: caseStudyPath("career-launchpad") },
    visual: <Bundle />,
  },
];

const Card = ({ card }: { card: CardData }) => (
  <article className="grid h-full gap-8 rounded-[28px] bg-v3-card p-6 text-v3-mist md:grid-cols-[1fr_1.15fr] md:p-9">
    <div className="flex flex-col">
      <p className="text-[13px] text-v3-dim">{card.kicker}</p>
      <h3 className="mt-5 text-[clamp(44px,5.4vw,88px)] font-medium leading-[0.9] tracking-[-0.05em] text-white">
        {card.name}
        <span className="text-v3-violet">.</span>
      </h3>
      <p className="mt-4 max-w-[36ch] text-[17px] leading-snug md:text-[19px]">{card.tagline}</p>

      <p className="mt-6 border-l-2 border-v3-violet pl-3 text-[15px] leading-snug text-white">
        <span className="block text-[12px] uppercase tracking-[0.08em] text-v3-dim">The rule</span>
        {card.rule}
      </p>

      <dl className="mt-auto grid grid-cols-3 gap-4 pt-8">
        {card.proof.map((item) => (
          <div key={item.label}>
            <dt className="sr-only">{item.label}</dt>
            <dd className="text-[clamp(22px,2.2vw,34px)] font-medium tabular-nums leading-none tracking-[-0.03em] text-white">
              {item.value}
            </dd>
            <dd className="mt-1.5 text-[12px] leading-snug text-v3-dim md:text-[13px]">{item.label}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <Link
          to={card.primary.to}
          className={`rounded-full bg-v3-violet px-5 py-2.5 font-medium text-white transition-transform hover:-translate-y-0.5 ${focus}`}
        >
          {card.primary.label} &rarr;
        </Link>
        {card.external?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={`text-v3-dim transition-colors hover:text-white ${focus}`}
          >
            {link.label} <span aria-hidden>&#8599;</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </div>

    <div className="min-h-[220px] md:min-h-0">{card.visual}</div>
  </article>
);

/** A card that sticks, then shrinks and dims as the cards after it slide over. */
const StackedCard = ({
  card,
  index,
  total,
  progress,
}: {
  card: CardData;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) => {
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - 1 - index) * 0.05]);
  const dim = useTransform(progress, [start, 1], [0, (total - 1 - index) * 0.35]);
  return (
    <div className="sticky h-[min(80vh,700px)]" style={{ top: `${88 + index * 18}px` }}>
      <motion.div style={{ scale }} className="relative h-full origin-top">
        <Card card={card} />
        <motion.div
          aria-hidden
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 rounded-[28px] bg-v3-stage"
        />
      </motion.div>
    </div>
  );
};

/**
 * 07 · AI lab (dark "voice" stage, after Onda's stacking service cards).
 * Desktop with motion: cards stick and stack. Phones and reduced motion: a plain list.
 */
const AiLab = () => {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 900px)");
  const stacked = wide && !reduce;
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="scroll-mt-16 bg-v3-stage px-[var(--v3-gutter)] py-[clamp(88px,14vh,180px)] font-grotesk text-v3-mist"
    >
      <div className="grid items-end gap-6 border-t border-v3-mist/20 pt-6 md:grid-cols-2 md:gap-0">
        <h2
          id="lab-title"
          className="text-[clamp(36px,4.6vw,72px)] font-normal leading-[0.98] tracking-[-0.04em] text-white md:pr-[var(--v3-gutter)] md:text-right"
        >
          AI lab
        </h2>
        <p className="max-w-[44ch] text-[15px] leading-relaxed text-v3-dim md:pl-[var(--v3-gutter)]">
          Two AI products I designed and built solo, with Claude Code and Cursor, each held to a
          quality bar written down before the code. And the AI suite I shipped at Internshala.
        </p>
      </div>

      <div ref={stackRef} className={`mt-12 flex flex-col ${stacked ? "gap-[14vh]" : "gap-4"}`}>
        {cards.map((card, i) =>
          stacked ? (
            <StackedCard
              key={card.key}
              card={card}
              index={i}
              total={cards.length}
              progress={scrollYProgress}
            />
          ) : (
            <Card key={card.key} card={card} />
          ),
        )}
      </div>
    </section>
  );
};

export default AiLab;
