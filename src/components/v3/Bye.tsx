import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

import { CONTACT } from "@/lib/contact";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage";

/**
 * 11 · Bye (dark footer, after Onda's sign-off; split wordmark idea from Evenkeel).
 * The portrait that opened the page as "Harsh"'s full stop closes it as "Bye"'s,
 * growing from a dot as the footer scrolls in. `home` prefixes in-page links off the homepage.
 */
const Bye = ({ home = "" }: { home?: string }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const dot = useTransform(scrollYProgress, [0.15, 0.85], [0.14, 1]);
  const word = useTransform(scrollYProgress, [0, 0.7], ["35%", "0%"]);

  const columns = [
    {
      title: "On this page",
      links: [
        { label: "The ledger", to: `${home}#ledger` },
        { label: "Selected work", to: `${home}#work` },
        { label: "The arc", to: `${home}#arc` },
        { label: "AI lab", to: `${home}#lab` },
      ],
    },
    {
      title: "More",
      links: [
        { label: "Hachi", to: "/lab/hachi" },
        { label: "Gist", to: "/lab/gist" },
        { label: "About", to: "/about" },
      ],
    },
    {
      title: "Elsewhere",
      links: [
        { label: "LinkedIn", href: CONTACT.linkedin },
        { label: "GitHub", href: CONTACT.github },
        { label: "Email", href: `mailto:${CONTACT.email}` },
      ],
    },
  ];

  return (
    <footer ref={ref} className="overflow-hidden bg-v3-stage px-[var(--v3-gutter)] pb-8 pt-[clamp(72px,12vh,140px)] font-grotesk text-v3-mist">
      <div className="grid gap-10 md:grid-cols-[1fr_auto]">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[12px] uppercase tracking-[0.08em] text-v3-dim">{col.title}</p>
              <ul className="mt-3 flex flex-col gap-2 text-[15px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"to" in link && link.to ? (
                      link.to.includes("#") ? (
                        <a href={link.to} className={`transition-colors hover:text-white ${focus}`}>
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.to} className={`transition-colors hover:text-white ${focus}`}>
                          {link.label}
                        </Link>
                      )
                    ) : (
                      <a
                        href={"href" in link ? link.href : undefined}
                        {...("href" in link && link.href?.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className={`transition-colors hover:text-white ${focus}`}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <a
          href={CONTACT.resume}
          download
          className={`h-fit w-fit rounded-full bg-v3-violet px-5 py-2.5 text-[15px] font-medium text-white transition-transform hover:-translate-y-0.5 ${focus}`}
        >
          Download résumé &darr;
        </a>
      </div>

      <p
        aria-hidden
        className="mt-[clamp(48px,10vh,120px)] flex items-baseline whitespace-nowrap pb-[0.2em] font-display font-extrabold leading-[0.8] tracking-[-0.05em] text-white text-[clamp(120px,36vw,600px)]"
      >
        <motion.span className="inline-block" style={reduce ? undefined : { y: word }}>
          Bye
        </motion.span>
        <motion.span
          className="ml-[0.04em] inline-block h-[0.62em] w-[0.62em] shrink-0 origin-bottom-left overflow-hidden rounded-full bg-v3-card"
          style={reduce ? undefined : { scale: dot }}
        >
          <img
            src="/portrait-circle.webp"
            alt=""
            width={720}
            height={720}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </motion.span>
      </p>

      <div className="mt-8 flex flex-col gap-2 border-t border-v3-mist/15 pt-5 text-[13px] text-v3-dim sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Harsh Deep Singh</p>
        <p>
          Layout ideas from the{" "}
          <a
            href="https://github.com/8bsite/accounting-firm-website-template"
            target="_blank"
            rel="noreferrer"
            className={`underline decoration-v3-dim/50 underline-offset-2 hover:text-white ${focus}`}
          >
            Evenkeel
          </a>{" "}
          and{" "}
          <a
            href="https://github.com/8bsite/design-studio-website-template"
            target="_blank"
            rel="noreferrer"
            className={`underline decoration-v3-dim/50 underline-offset-2 hover:text-white ${focus}`}
          >
            Onda
          </a>{" "}
          templates by 8B (MIT).
        </p>
      </div>
    </footer>
  );
};

export default Bye;
