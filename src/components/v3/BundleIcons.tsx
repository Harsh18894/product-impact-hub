import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * Line drawings for the four Career Launchpad AI tiles in the AI lab. One stroke style
 * throughout (2px, round caps) so they read as one set; each draws itself in when the tile
 * scrolls into view, and appears finished with reduced motion. Soft ink on the dark tile,
 * with one violet accent per drawing.
 */
export type BundleIconName = "interview" | "resume" | "match" | "project";

const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: (i: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 0.9, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2, delay: 0.15 + i * 0.08 } },
  }),
};

const ink = "rgb(var(--v3-mist) / 0.75)";
const accent = "rgb(var(--v3-violet))";
const faint = "rgb(var(--v3-mist) / 0.25)";

const BundleIcon = ({ name }: { name: BundleIconName }) => {
  const reduce = useReducedMotion();

  const common = {
    fill: "none",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    variants: draw,
  };

  return (
    <motion.svg
      viewBox="0 0 96 96"
      aria-hidden
      className="h-[clamp(52px,7.5vw,120px)] w-[clamp(52px,7.5vw,120px)]"
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {name === "interview" && (
        <>
          {/* A speech bubble carrying a voice waveform. */}
          <motion.path
            {...common}
            custom={0}
            stroke={ink}
            d="M18 14h58a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H42L28 74V62h-10A10 10 0 0 1 8 52V24a10 10 0 0 1 10-10z"
          />
          {[
            [26, 8],
            [33, 14],
            [40, 22],
            [47, 12],
            [54, 18],
            [61, 10],
            [68, 6],
          ].map(([x, h], i) => (
            <motion.line
              key={x}
              {...common}
              custom={1 + i * 0.4}
              stroke={i === 2 ? accent : ink}
              x1={x}
              x2={x}
              y1={38 - h / 2}
              y2={38 + h / 2}
            />
          ))}
        </>
      )}

      {name === "resume" && (
        <>
          {/* A résumé with one line flagged, under a magnifier. */}
          <motion.path {...common} custom={0} stroke={ink} d="M20 8h34l18 18v58a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z" />
          <motion.path {...common} custom={0.5} stroke={ink} d="M54 8v18h18" />
          <motion.line {...common} custom={1} stroke={faint} x1={26} x2={46} y1={34} y2={34} />
          <motion.line {...common} custom={1.3} stroke={accent} strokeWidth={4} x1={26} x2={58} y1={46} y2={46} />
          <motion.line {...common} custom={1.6} stroke={faint} x1={26} x2={52} y1={58} y2={58} />
          <motion.line {...common} custom={1.9} stroke={faint} x1={26} x2={40} y1={70} y2={70} />
          <motion.circle {...common} custom={2.4} stroke={ink} cx={64} cy={62} r={13} />
          <motion.line {...common} custom={2.8} stroke={ink} strokeWidth={3} x1={73.5} y1={71.5} x2={86} y2={84} />
        </>
      )}

      {name === "match" && (
        <>
          {/* A learner linked to three jobs; the best match is ticked. */}
          <motion.circle {...common} custom={0} stroke={ink} cx={20} cy={40} r={7} />
          <motion.path {...common} custom={0.4} stroke={ink} d="M8 62c0-8 5-13 12-13s12 5 12 13" />
          {[
            [16, faint],
            [44, accent],
            [72, faint],
          ].map(([y, color], i) => (
            <motion.path
              key={y as number}
              {...common}
              custom={1 + i * 0.3}
              stroke={color as string}
              d={`M34 48C46 48 44 ${(y as number) + 8} 56 ${(y as number) + 8}`}
            />
          ))}
          {[
            [16, ink],
            [44, accent],
            [72, ink],
          ].map(([y, color], i) => (
            <motion.rect
              key={`r${y}`}
              {...common}
              custom={2 + i * 0.3}
              stroke={color as string}
              x={56}
              y={y as number}
              width={32}
              height={16}
              rx={4}
            />
          ))}
          <motion.path {...common} custom={3.2} stroke={accent} strokeWidth={2.5} d="M66 52l4 4 8-8" />
        </>
      )}

      {name === "project" && (
        <>
          {/* A code window with a project's progress filling underneath. */}
          <motion.rect {...common} custom={0} stroke={ink} x={8} y={12} width={80} height={56} rx={6} />
          <motion.line {...common} custom={0.4} stroke={ink} x1={8} x2={88} y1={24} y2={24} />
          <motion.path {...common} custom={1} stroke={ink} d="M38 36l-9 9 9 9" />
          <motion.path {...common} custom={1.3} stroke={ink} d="M58 36l9 9-9 9" />
          <motion.path {...common} custom={1.6} stroke={accent} d="M52 34l-8 22" />
          <motion.line {...common} custom={2} stroke={faint} strokeWidth={5} x1={10} x2={86} y1={82} y2={82} />
          <motion.line {...common} custom={2.4} stroke={accent} strokeWidth={5} x1={10} x2={60} y1={82} y2={82} />
        </>
      )}
    </motion.svg>
  );
};

export default BundleIcon;
