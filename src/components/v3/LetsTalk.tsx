import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

import { CONTACT } from "@/lib/contact";

const EASE = [0.22, 1, 0.36, 1] as const;

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-v3-violet";

const links = [
  { label: "LinkedIn", note: "Connect or message", href: CONTACT.linkedin, external: true },
  { label: "Book a call", note: "Pick a slot on Calendly", href: CONTACT.calendly, external: true },
  { label: "GitHub", note: "Hachi, Gist and this site", href: CONTACT.github, external: true },
  { label: "Résumé", note: "Download the PDF", href: CONTACT.resume, download: true },
];

/** 10 · Let's talk (the one violet field, after Onda's contact section). */
const LetsTalk = () => {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-16 bg-v3-violet px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)] pt-[clamp(72px,12vh,140px)] font-grotesk text-white"
    >
      <h2
        id="contact-title"
        className="flex items-baseline font-display font-extrabold leading-[0.82] tracking-[-0.045em] text-[clamp(84px,19vw,320px)]"
      >
        {/* The mask is what gets observed: the words start clipped out of view, so watching
            them directly would never fire. */}
        <motion.span
          className="inline-block overflow-hidden pb-[0.04em] pt-[0.06em]"
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            Let&rsquo;s talk
          </motion.span>
        </motion.span>
        <motion.span
          aria-hidden
          className="ml-[0.03em] inline-block h-[0.16em] w-[0.16em] shrink-0 rounded-full bg-white"
          initial={reduce ? false : { y: "-2.2em", opacity: 0 }}
          whileInView={{ y: "0em", opacity: 1 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.6 }}
        />
      </h2>

      <div className="mt-[clamp(40px,7vh,88px)] grid gap-12 border-t border-white/30 pt-8 md:grid-cols-2 md:gap-0">
        <div className="md:pr-[var(--v3-gutter)]">
          <p className="text-[clamp(26px,2.6vw,40px)] leading-[1.1] tracking-[-0.03em]">
            Open to product roles.
          </p>
          <p className="mt-3 max-w-[40ch] text-[17px] leading-snug text-white">
            0&rarr;1 products, monetization, growth and AI. Based in Gurugram, India, and open to
            relocation.
          </p>

          <p className="mt-10 text-[12px] uppercase tracking-[0.08em] text-white">Email</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={`mailto:${CONTACT.email}`}
              className={`break-all text-[clamp(20px,2.2vw,32px)] tracking-[-0.02em] underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white ${focus}`}
            >
              {CONTACT.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className={`rounded-full border border-white/50 px-4 py-1.5 text-[14px] transition-colors hover:bg-white hover:text-v3-violet ${focus}`}
            >
              {copied ? "Copied" : "Copy"}
            </button>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
        </div>

        <ul className="md:border-l md:border-white/30 md:pl-[var(--v3-gutter)]">
          {links.map((link) => (
            <li key={link.label} className="border-b border-white/25 first:border-t md:first:border-t-0">
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(link.download ? { download: true } : {})}
                className={`group flex items-baseline justify-between gap-6 py-5 ${focus}`}
              >
                <span className="text-[clamp(24px,2.4vw,36px)] tracking-[-0.03em]">{link.label}</span>
                <span className="flex items-baseline gap-3 text-[14px] text-white">
                  <span className="hidden sm:inline">{link.note}</span>
                  <span aria-hidden className="text-[20px] transition-transform group-hover:translate-x-1">
                    {link.download ? "↓" : "↗"}
                  </span>
                  {link.external && <span className="sr-only">(opens in a new tab)</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LetsTalk;
