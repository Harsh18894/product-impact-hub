import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import SEO from "@/components/SEO";
import Bye from "@/components/v3/Bye";
import Nav from "@/components/v3/Nav";
import PostThumb from "@/components/v3/PostThumb";
import { fetchBlogPosts } from "@/lib/sanity";
import { HOME } from "@/lib/site";
import { formatMonth, imageOriginal, writingBySlug, writingPosts } from "@/lib/writing";

interface Row {
  slug: string;
  title: string;
  topic: string;
  line: string;
  minutes: string;
  month: string;
  /** The original summary graphic, if the post has one. */
  image?: string;
}

const fromStatic = writingPosts.map<Row>((p) => ({
  slug: p.slug,
  title: p.title,
  topic: p.topic,
  line: p.line,
  minutes: `${p.minutes} min read`,
  month: formatMonth(p.date),
  image: imageOriginal(p.image),
}));

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-v3-violet";

/**
 * /writing: every post on one light sheet, newest first, on the vertical rule.
 * The list in src/lib/writing.ts is rendered at build time; once Sanity answers, any post
 * published there but not yet listed in the repo is added (and any unpublished one dropped).
 */
const WritingIndex = () => {
  const [rows, setRows] = useState<Row[]>(fromStatic);

  useEffect(() => {
    let alive = true;
    fetchBlogPosts()
      .then((live) => {
        if (!alive || live.length === 0) return;
        setRows(
          live.map((post) => {
            const known = writingBySlug.get(post.slug);
            return known
              ? fromStatic.find((r) => r.slug === known.slug)!
              : {
                  slug: post.slug,
                  title: post.title,
                  topic: post.category,
                  line: post.excerpt,
                  minutes: post.readTime,
                  month: post.publishedAt,
                  image: post.imageUrl,
                };
          }),
        );
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-ink">
      <SEO
        title="Writing | Harsh Deep Singh"
        description="How a product manager reads the moves other companies make: AI agents, search, monetization and edtech, and what each bet would take to work."
        path="/writing"
        image="/og/home.png"
      />
      <Nav home={HOME} solid />

      <main className="px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)] pt-28 md:pt-32">
        <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
          <h1 className="text-[clamp(44px,6vw,96px)] font-normal leading-[0.95] tracking-[-0.045em] md:pr-[var(--v3-gutter)] md:text-right">
            Writing<span className="text-v3-violet">.</span>
          </h1>
          <p className="max-w-[44ch] text-[16px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
            How I read the product moves other companies make: what they are betting on, and what
            it would take to work. Newest first.
          </p>
        </div>

        <ul className="relative mt-12">
          <span aria-hidden className="absolute bottom-0 left-1/2 top-0 hidden w-px bg-v3-ink md:block" />
          {rows.map((row) => (
            <li key={row.slug} className="border-t border-v3-hairline">
              <Link
                to={`/blog/${row.slug}`}
                className={`group grid gap-3 py-7 transition-colors hover:bg-v3-sheet md:grid-cols-2 md:gap-0 md:py-9 ${focus}`}
              >
                <span className="grid grid-cols-[1fr_auto] items-start gap-4 md:gap-8 md:pr-[var(--v3-gutter)]">
                  <span className="flex flex-col gap-1 text-[13px] text-v3-label md:items-end md:gap-1.5 md:text-right">
                    <span>{row.month}</span>
                    <span>
                      {row.topic} &nbsp;·&nbsp; {row.minutes}
                    </span>
                  </span>
                  {row.image && <PostThumb url={row.image} className="w-[120px] md:w-[clamp(160px,16vw,240px)]" />}
                </span>
                <span className="md:pl-[var(--v3-gutter)]">
                  <span className="block text-[clamp(22px,2.2vw,34px)] font-normal leading-[1.1] tracking-[-0.03em] transition-colors group-hover:text-v3-violet">
                    {row.title}
                    <span aria-hidden className="ml-2 inline-block text-v3-violet transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                  <span className="mt-2.5 block max-w-[58ch] text-[16px] leading-snug text-v3-label">{row.line}</span>
                </span>
              </Link>
            </li>
          ))}
          <li aria-hidden className="h-px bg-v3-hairline" />
        </ul>
      </main>
      <Bye home={HOME} />
    </div>
  );
};

export default WritingIndex;
