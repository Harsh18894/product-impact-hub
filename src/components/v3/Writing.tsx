import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import PostThumb from "@/components/v3/PostThumb";
import { imageOriginal, writingPosts } from "@/lib/writing";

const EASE = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage";

/**
 * 07b · Writing (dark "voice" stage, after the AI lab). Three hand-picked posts on the
 * vertical rule: the topic, reading time and the post's summary graphic left of it, the title
 * and the argument in one line right of it. Dates are left off on purpose; the full list
 * lives on /writing.
 */
const Writing = () => {
  const reduce = useReducedMotion();
  const featured = writingPosts.filter((p) => p.featured).slice(0, 3);

  return (
    <section
      id="writing"
      aria-labelledby="writing-title"
      className="scroll-mt-16 bg-v3-stage px-[var(--v3-gutter)] pb-[clamp(88px,14vh,180px)] font-grotesk text-v3-mist"
    >
      <div className="grid items-end gap-6 border-t border-v3-mist/20 pt-6 md:grid-cols-2 md:gap-0">
        <h2
          id="writing-title"
          className="text-[clamp(36px,4.6vw,72px)] font-normal leading-[0.98] tracking-[-0.04em] text-white md:pr-[var(--v3-gutter)] md:text-right"
        >
          Writing
        </h2>
        <p className="max-w-[44ch] text-[15px] leading-relaxed text-v3-dim md:pl-[var(--v3-gutter)]">
          How I read the product moves other companies make: what they are betting on, and what
          it would take to work.
        </p>
      </div>

      <ul className="relative mt-12">
        <span aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-v3-mist/25 md:block" />
        {featured.map((post, i) => (
          <motion.li
            key={post.slug}
            className="border-t border-v3-mist/15"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
          >
            <Link
              to={`/blog/${post.slug}`}
              className={`group grid gap-3 py-7 md:grid-cols-2 md:gap-0 md:py-10 ${focus}`}
            >
              <span className="grid grid-cols-[1fr_auto] items-start gap-4 md:gap-8 md:pr-[var(--v3-gutter)]">
                <span className="flex flex-col gap-1 text-[13px] text-v3-dim md:items-end md:gap-2 md:text-right">
                  <span className="tabular-nums">{pad(i + 1)}</span>
                  <span>
                    {post.topic} &nbsp;·&nbsp; {post.minutes} min read
                  </span>
                </span>
                <PostThumb url={imageOriginal(post.image)} tone="dark" className="w-[120px] md:w-[clamp(160px,16vw,240px)]" />
              </span>
              <span className="md:pl-[var(--v3-gutter)]">
                <span className="block text-[clamp(24px,2.5vw,40px)] font-normal leading-[1.08] tracking-[-0.03em] text-white transition-colors group-hover:text-v3-violet-soft">
                  {post.title}
                  <span
                    aria-hidden
                    className="ml-2 inline-block text-v3-violet transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </span>
                <span className="mt-3 block max-w-[56ch] text-[16px] leading-snug text-v3-dim">{post.line}</span>
              </span>
            </Link>
          </motion.li>
        ))}
        <li aria-hidden className="h-px bg-v3-mist/15" />
      </ul>

      <div className="mt-8 md:pl-[calc(50%+var(--v3-gutter))]">
        <Link
          to="/writing"
          className={`inline-flex items-center gap-2 rounded-full border border-v3-mist/40 px-5 py-2.5 text-[15px] text-white transition-colors hover:border-v3-violet hover:bg-v3-violet ${focus}`}
        >
          All {writingPosts.length} posts <span aria-hidden>&rarr;</span>
        </Link>
      </div>
    </section>
  );
};

export default Writing;
