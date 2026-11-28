import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { milestones, type Milestone } from "@/lib/arc";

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

// Milestones sit along the first ~80% of the ruler, so each one's text can start at its tick
// and the last still fits; the rest of the ruler is "now", which the marker runs on into.
const SPAN = 0.78;
const position = (i: number) => (SPAN * i) / (milestones.length - 1);

const Title = ({ m, reached }: { m: Milestone; reached: boolean }) => (
  <span className="relative inline">
    {m.title}
    {m.kind === "ended" && (
      <span
        aria-hidden
        className={`absolute inset-x-[-0.08em] top-[58%] h-[0.09em] origin-left bg-v3-red transition-transform duration-500 ${
          reached ? "scale-x-100" : "scale-x-0"
        }`}
      />
    )}
  </span>
);

const Header = () => (
  <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
    <h2
      id="arc-title"
      className="text-[clamp(36px,4.6vw,72px)] font-normal leading-[0.98] tracking-[-0.04em] md:pr-[var(--v3-gutter)] md:text-right"
    >
      The arc
    </h2>
    <p className="max-w-[40ch] text-[15px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
      Engineer, teacher, product manager. One company for most of it: long enough to launch a
      product, watch it get shut down, and build the thing that replaced it.
    </p>
  </div>
);

/** Phones and reduced motion: a vertical ruler with every milestone in its finished state. */
const VerticalArc = () => (
  <section
    id="arc"
    aria-labelledby="arc-title"
    className="scroll-mt-20 bg-v3-paper px-[var(--v3-gutter)] pb-[clamp(88px,14vh,180px)] font-grotesk text-v3-ink"
  >
    <Header />
    <ol className="relative mt-10 border-l border-v3-ink">
      {milestones.map((m) => (
        <li key={m.title} className="relative pb-8 pl-6 last:pb-0">
          <span
            aria-hidden
            className={`absolute -left-[5px] top-[7px] h-[9px] w-[9px] rounded-full ${
              m.kind === "ended" ? "bg-v3-red" : "bg-v3-ink"
            }`}
          />
          {m.year && <span className="block text-[13px] tabular-nums text-v3-label">{m.year}</span>}
          <span className="mt-0.5 block text-[20px] leading-tight tracking-[-0.02em]">
            <Title m={m} reached />
          </span>
          <span className="mt-1 block max-w-[44ch] text-[15px] leading-snug text-v3-label">
            {m.note}
          </span>
        </li>
      ))}
    </ol>
  </section>
);

/**
 * Desktop with motion: the stage pins while a red marker crosses the ruler; each milestone
 * turns from grey to ink as the marker reaches it, and the shutdown is struck through in red.
 */
const PinnedArc = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Hold briefly at both ends so the first and last milestones get a beat on screen.
  const marker = useTransform(scrollYProgress, [0.06, 0.94], [0, 1], { clamp: true });
  const left = useTransform(marker, (v) => `${v * 100}%`);
  const [reachedCount, setReachedCount] = useState(0);
  useMotionValueEvent(marker, "change", (v) => {
    setReachedCount(milestones.filter((_, i) => position(i) <= v + 0.005).length);
  });

  return (
    <section
      ref={ref}
      id="arc"
      aria-labelledby="arc-title"
      className="relative h-[260vh] bg-v3-paper font-grotesk text-v3-ink"
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-[var(--v3-gutter)] pb-10 pt-[104px]">
        <Header />

        <div className="relative my-auto h-[min(52vh,440px)]">
          {/* The ruler. */}
          <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-v3-ink" />
          <span
            aria-hidden
            className="absolute right-0 top-1/2 -translate-y-[calc(100%+10px)] text-[13px] text-v3-label"
          >
            Now &rarr;
          </span>

          <ol>
            {milestones.map((m, i) => {
              const reached = i < reachedCount;
              const above = i % 2 === 0;
              const pos = position(i);
              return (
                <li
                  key={m.title}
                  className="absolute w-[min(19vw,260px)]"
                  style={{
                    left: `${pos * 100}%`,
                    ...(above ? { bottom: "calc(50% + 28px)" } : { top: "calc(50% + 28px)" }),
                  }}
                >
                  <div
                    className={`transition-colors duration-500 ${
                      reached ? "text-v3-ink" : "text-v3-ink/25"
                    }`}
                  >
                    {m.year && (
                      <span
                        className={`block text-[13px] tabular-nums transition-colors duration-500 ${
                          reached ? "text-v3-red" : ""
                        }`}
                      >
                        {m.year}
                      </span>
                    )}
                    <span className="mt-0.5 block text-[clamp(17px,1.45vw,22px)] leading-tight tracking-[-0.02em]">
                      <Title m={m} reached={reached} />
                    </span>
                    <span
                      className={`mt-1.5 block text-[13px] leading-snug transition-colors duration-500 lg:text-[14px] ${
                        reached ? "text-v3-label" : ""
                      }`}
                    >
                      {m.note}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Ticks, drawn on the ruler at each milestone. */}
          {milestones.map((m, i) => {
            const reached = i < reachedCount;
            return (
              <span
                key={m.title}
                aria-hidden
                className={`absolute top-1/2 h-[18px] w-px transition-colors duration-500 ${
                  i % 2 === 0 ? "-translate-y-full" : ""
                } ${reached ? (m.kind === "ended" ? "bg-v3-red" : "bg-v3-ink") : "bg-v3-ink/25"}`}
                style={{ left: `${position(i) * 100}%` }}
              />
            );
          })}

          {/* The red marker. */}
          <motion.span
            aria-hidden
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ left }}
          >
            <span className="block h-[13px] w-[13px] rounded-full bg-v3-red ring-4 ring-v3-paper" />
          </motion.span>
        </div>
      </div>
    </section>
  );
};

/**
 * 06 · The arc (light sheet, after Evenkeel's "month on the books" ruler).
 * The two layouts are separate components so the scroll tracker binds when the pinned one mounts.
 */
const Arc = () => {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 900px)");
  return wide && !reduce ? <PinnedArc /> : <VerticalArc />;
};

export default Arc;
