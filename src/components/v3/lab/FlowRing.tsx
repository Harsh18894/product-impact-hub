import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import type { LabProject } from "@/lib/lab";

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

type Flow = LabProject["flow"];

const SIZE = 400;
const R = 168;
const C = SIZE / 2;

const station = (i: number, n: number) => {
  const angle = ((-90 + (360 * i) / n) * Math.PI) / 180;
  return { x: C + R * Math.cos(angle), y: C + R * Math.sin(angle) };
};

const Heading = ({ flow }: { flow: Flow }) => (
  <div className="max-w-[52ch]">
    <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">How it works</p>
    <h2 className="mt-3 text-[clamp(32px,3.8vw,60px)] font-normal leading-[1] tracking-[-0.04em] text-white">
      {flow.title}
    </h2>
    <p className="mt-4 text-[17px] leading-snug text-v3-dim">{flow.intro}</p>
  </div>
);

const StageText = ({ stage, i, active }: { stage: Flow["stages"][number]; i: number; active: boolean }) => (
  <div className={`transition-opacity duration-500 ${active ? "opacity-100" : "opacity-35"}`}>
    <p className="text-[13px] tabular-nums text-v3-dim">
      {pad(i + 1)}
      {stage.optional && <span className="ml-2 text-v3-violet-soft">only when needed</span>}
    </p>
    <h3 className="mt-1 text-[clamp(26px,2.6vw,40px)] font-normal leading-tight tracking-[-0.03em] text-white">
      {stage.name}
    </h3>
    <p className="mt-2 max-w-[38ch] text-[17px] leading-snug text-v3-mist">{stage.note}</p>
  </div>
);

/** Phones and reduced motion: a numbered list, every stage at full strength. */
const FlowList = ({ flow }: { flow: Flow }) => (
  <section className="bg-v3-stage px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] font-grotesk">
    <Heading flow={flow} />
    <ol className="mt-10 flex flex-col gap-8 border-l border-v3-mist/20 pl-6">
      {flow.stages.map((stage, i) => (
        <li key={stage.name}>
          <StageText stage={stage} i={i} active />
        </li>
      ))}
    </ol>
  </section>
);

/** Desktop with motion: the ring pins while the stages scroll past; the arc follows. */
const PinnedRing = ({ flow }: { flow: Flow }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const n = flow.stages.length;
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setActive(Math.min(n - 1, Math.max(0, Math.floor(v * n)))),
  );

  return (
    <section className="bg-v3-stage px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] font-grotesk">
      <Heading flow={flow} />
      <div ref={ref} className="mt-16 grid grid-cols-2 gap-[var(--v3-gutter)]">
        <div className="relative">
          <div className="sticky top-[18vh] flex justify-center">
            <svg
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="h-auto w-[min(34vw,440px)]"
              role="img"
              aria-label={`${n} stages: ${flow.stages.map((s) => s.name).join(", ")}`}
            >
              <circle cx={C} cy={C} r={R} fill="none" stroke="rgb(var(--v3-mist) / 0.15)" strokeWidth={2} />
              <motion.circle
                cx={C}
                cy={C}
                r={R}
                fill="none"
                stroke="rgb(var(--v3-violet))"
                strokeWidth={3}
                strokeLinecap="round"
                transform={`rotate(-90 ${C} ${C})`}
                style={{ pathLength: scrollYProgress }}
              />
              {flow.stages.map((stage, i) => {
                const p = station(i, n);
                const reached = i <= active;
                return (
                  <circle
                    key={stage.name}
                    cx={p.x}
                    cy={p.y}
                    r={i === active ? 11 : 7}
                    fill={reached ? "rgb(var(--v3-violet))" : "rgb(var(--v3-stage))"}
                    stroke={reached ? "rgb(var(--v3-violet))" : "rgb(var(--v3-mist) / 0.45)"}
                    strokeWidth={2}
                    strokeDasharray={stage.optional && !reached ? "3 3" : undefined}
                    style={{ transition: "r 300ms, fill 300ms, stroke 300ms" }}
                  />
                );
              })}
              <text
                x={C}
                y={C - 6}
                textAnchor="middle"
                className="fill-white font-grotesk"
                style={{ fontSize: 64, letterSpacing: "-0.04em" }}
              >
                {pad(active + 1)}
              </text>
              <text
                x={C}
                y={C + 34}
                textAnchor="middle"
                className="fill-v3-dim font-grotesk"
                style={{ fontSize: 18 }}
              >
                {flow.stages[active].name}
              </text>
            </svg>
          </div>
        </div>

        <ol>
          {flow.stages.map((stage, i) => (
            <li key={stage.name} className="flex min-h-[34vh] items-center">
              <StageText stage={stage} i={i} active={i === active} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/** "How it works" on a lab page (dark, after Onda's ring of process stations). */
const FlowRing = ({ flow }: { flow: Flow }) => {
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 900px)");
  return wide && !reduce ? <PinnedRing flow={flow} /> : <FlowList flow={flow} />;
};

export default FlowRing;
