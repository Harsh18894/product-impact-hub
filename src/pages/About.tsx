import { motion, useReducedMotion } from "framer-motion";

import Bye from "@/components/v3/Bye";
import LetsTalk from "@/components/v3/LetsTalk";
import Nav from "@/components/v3/Nav";
import SEO from "@/components/SEO";
import { aboutIntro, aboutOutside, leadership, toolkit } from "@/lib/about";
import { education, timelineRoles } from "@/lib/careerTimeline";
import { HOME } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const SectionHead = ({ title, intro }: { title: string; intro?: string }) => (
  <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
    <h2 className="text-[clamp(32px,3.8vw,60px)] font-normal leading-[1] tracking-[-0.04em] md:pr-[var(--v3-gutter)] md:text-right">
      {title}
    </h2>
    {intro && (
      <p className="max-w-[44ch] text-[15px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">{intro}</p>
    )}
  </div>
);

/**
 * /about (docs/redesign-plan.md, P6). Dark hero with the portrait, then the full career on
 * Evenkeel's rule, then leadership and toolkit, then the shared contact and footer.
 */
const About = () => {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-screen bg-v3-stage font-grotesk">
      <SEO
        title="About | Harsh Deep Singh"
        description="Harsh Deep Singh: product manager, former engineer and teacher. Six years taking product lines at Internshala through PMF, growth, decline and rebuild."
        path="/about"
        image="/og/about.png"
        type="profile"
      />
      <Nav home={HOME} />

      <main>
        {/* Hero */}
        <section className="grid gap-12 px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)] pt-28 text-v3-mist md:grid-cols-12 md:pt-36">
          <div className="md:col-span-7">
            <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">About</p>
            <h1 className="mt-5 text-[clamp(56px,7.6vw,132px)] font-medium leading-[0.9] tracking-[-0.055em] text-white">
              Harsh Deep Singh<span className="text-v3-violet">.</span>
            </h1>
            <div className="mt-10 flex max-w-[58ch] flex-col gap-5 text-[clamp(17px,1.35vw,20px)] leading-relaxed">
              {aboutIntro.map((p, i) => (
                <p key={p} className={i === 0 ? "text-[clamp(20px,1.7vw,26px)] leading-snug text-white" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </div>
          <motion.figure
            className="overflow-hidden rounded-[28px] bg-v3-card md:col-span-5 md:self-end"
            initial={reduce ? false : { clipPath: "circle(12% at 50% 30%)" }}
            animate={{ clipPath: "circle(100% at 50% 30%)" }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          >
            <img
              src="/website-image-new.webp"
              alt="Harsh Deep Singh"
              width={1024}
              height={1536}
              className="h-auto w-full object-cover"
            />
          </motion.figure>
        </section>

        {/* Career */}
        <section className="bg-v3-paper px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-ink">
          <SectionHead
            title="Where I’ve worked"
            intro="Engineer, teacher, product manager. One company for most of it."
          />
          <ol className="relative mt-12">
            <span aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-v3-ink md:block" />
            {timelineRoles.map((role) => (
              <li
                key={`${role.title}-${role.start}`}
                className="grid gap-3 border-t border-v3-hairline py-8 md:grid-cols-2 md:gap-0"
              >
                <div className="md:pr-[var(--v3-gutter)] md:text-right">
                  <p className="text-[clamp(22px,2vw,30px)] tabular-nums tracking-[-0.025em]">
                    {role.start} &ndash; {role.end}
                  </p>
                  {role.location && <p className="mt-1 text-[14px] text-v3-label">{role.location}</p>}
                </div>
                <div className="max-w-[60ch] md:pl-[var(--v3-gutter)]">
                  <h3 className="text-[clamp(20px,1.8vw,26px)] font-normal leading-tight tracking-[-0.02em]">
                    {role.title}, {role.org}
                  </h3>
                  {role.progression && <p className="mt-1 text-[15px] text-v3-violet">{role.progression}</p>}
                  {role.subtitle && <p className="mt-1 text-[15px] text-v3-violet">{role.subtitle}</p>}
                  <p className="mt-3 text-[16px] leading-relaxed text-v3-label">{role.description}</p>
                </div>
              </li>
            ))}
            <li className="grid gap-3 border-y border-v3-hairline py-8 md:grid-cols-2 md:gap-0">
              <div className="md:pr-[var(--v3-gutter)] md:text-right">
                <p className="text-[clamp(22px,2vw,30px)] tabular-nums tracking-[-0.025em]">{education.years}</p>
              </div>
              <div className="max-w-[60ch] md:pl-[var(--v3-gutter)]">
                <h3 className="text-[clamp(20px,1.8vw,26px)] font-normal leading-tight tracking-[-0.02em]">
                  {education.degree}
                </h3>
                <p className="mt-1 text-[15px] text-v3-violet">{education.school}</p>
                <p className="mt-3 text-[16px] leading-relaxed text-v3-label">{education.description}</p>
              </div>
            </li>
          </ol>
        </section>

        {/* Leadership + toolkit */}
        <section className="bg-v3-sheet px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-ink">
          <SectionHead title="People and tools" />
          <dl className="mt-12 grid gap-8 md:grid-cols-3">
            {leadership.map((item) => (
              <div key={item.label} className="border-t border-v3-ink/15 pt-5">
                <dt className="sr-only">{item.label}</dt>
                <dd className="text-[clamp(48px,5vw,80px)] font-medium tabular-nums leading-none tracking-[-0.045em] text-v3-violet">
                  {item.value}
                </dd>
                <dd className="mt-2 text-[16px] text-v3-label">{item.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {toolkit.map((group) => (
              <div key={group.group}>
                <h3 className="text-[13px] uppercase tracking-[0.08em] text-v3-label">{group.group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-v3-ink/20 bg-v3-paper px-3 py-1 text-[14px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-[60ch] border-t border-v3-ink/15 pt-6 text-[17px] leading-relaxed text-v3-label">
            {aboutOutside}
          </p>
        </section>

        <LetsTalk />
      </main>
      <Bye home={HOME} />
    </div>
  );
};

export default About;
