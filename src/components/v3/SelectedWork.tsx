import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { caseStudyPath } from "@/lib/site";
import { workCards, type WorkCard } from "@/lib/work";

const pad = (n: number) => String(n).padStart(2, "0");

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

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

export const Card = ({ card, index, pinned }: { card: WorkCard; index: number; pinned: boolean }) => (
  <Link
    to={caseStudyPath(card.slug)}
    className={`group flex shrink-0 flex-col justify-between gap-10 rounded-[28px] bg-v3-sheet p-6 transition-colors hover:bg-[#ebebeb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-4 md:p-10 ${
      pinned ? "h-[min(68vh,620px)] w-[min(76vw,1000px)]" : "w-full"
    }`}
  >
    <div className="flex items-baseline justify-between gap-6 text-[13px] text-v3-label">
      <span className="tabular-nums">
        {pad(index + 1)} / {pad(workCards.length)}
      </span>
      <span className="inline-flex items-center gap-1.5 text-v3-ink">
        Read the case study
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          &rarr;
        </span>
      </span>
    </div>

    <div className="grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
      <div>
        <h3 className="text-[clamp(32px,3.6vw,56px)] font-normal leading-[0.98] tracking-[-0.04em]">
          {card.title}
        </h3>
        <p className="mt-4 max-w-[34ch] text-[17px] leading-snug text-v3-ink/80 md:text-[19px]">
          {card.call}
        </p>
      </div>

      <div className="md:text-right">
        {card.stat.before && (
          <span className="relative inline-block text-[clamp(20px,1.8vw,28px)] tabular-nums tracking-[-0.02em] text-v3-label">
            {card.stat.before}
            <span
              aria-hidden
              className="absolute inset-x-[-0.1em] top-[55%] h-[0.075em] -translate-y-1/2 bg-v3-red"
            />
            <span className="sr-only"> before, now</span>
          </span>
        )}
        <span className="block text-[clamp(64px,8vw,132px)] font-medium tabular-nums leading-[0.9] tracking-[-0.05em] text-v3-violet">
          {card.stat.after}
        </span>
        <span className="mt-2 block text-[15px] text-v3-label">{card.stat.label}</span>
      </div>
    </div>

    <ul className="grid gap-x-6 gap-y-2 border-t border-v3-hairline pt-4 text-[13px] md:grid-cols-3 md:text-[14px]">
      {card.facts.map((fact) => (
        <li key={fact}>{fact}</li>
      ))}
    </ul>
  </Link>
);

const Header = ({ counter }: { counter?: number }) => (
  <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
    <h2
      id="work-title"
      className="text-[clamp(36px,4.6vw,72px)] font-normal leading-[0.98] tracking-[-0.04em] md:pr-[var(--v3-gutter)] md:text-right"
    >
      Selected work
    </h2>
    <div className="flex items-end justify-between gap-6 md:pl-[var(--v3-gutter)]">
      <p className="max-w-[40ch] text-[15px] leading-relaxed text-v3-label">
        Five products at Internshala, from the first funnel I rebuilt to the AI-led product that
        replaced the one we shut down.
      </p>
      {counter !== undefined && (
        <span aria-hidden className="text-[15px] tabular-nums text-v3-label">
          <span className="text-v3-ink">{pad(counter)}</span> / {pad(workCards.length)}
        </span>
      )}
    </div>
  </div>
);

/** Desktop with motion: the stage pins and vertical scroll slides the cards sideways. */
const PinnedTrack = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);

  useIsoLayoutEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setCurrent(Math.min(workCards.length, Math.floor(value * workCards.length) + 1));
  });

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-title"
      className="relative bg-v3-paper font-grotesk text-v3-ink"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden pt-[72px]">
        <div className="px-[var(--v3-gutter)]">
          <Header counter={current} />
        </div>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-6 px-[var(--v3-gutter)]"
        >
          {workCards.map((card, i) => (
            <Card key={card.slug} card={card} index={i} pinned />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/** Phones, narrow screens and reduced motion: a plain vertical stack. */
const StackedCards = () => (
  <section
    id="work"
    aria-labelledby="work-title"
    className="scroll-mt-20 bg-v3-paper px-[var(--v3-gutter)] pb-[clamp(88px,14vh,180px)] font-grotesk text-v3-ink"
  >
    <Header />
    <div className="mt-10 flex flex-col gap-4">
      {workCards.map((card, i) => (
        <Card key={card.slug} card={card} index={i} pinned={false} />
      ))}
    </div>
  </section>
);

/**
 * 05 · Selected work (light sheet, after Onda's pinned sideways track).
 * The two layouts are separate components so the scroll tracker binds when the pinned one mounts.
 */
const SelectedWork = () => {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 900px)");
  return wide && !reduce ? <PinnedTrack /> : <StackedCards />;
};

export default SelectedWork;
