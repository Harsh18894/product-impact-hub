import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import SEO from "@/components/SEO";
import Bye from "@/components/v3/Bye";
import Nav from "@/components/v3/Nav";
import PortableText from "@/components/v3/PortableText";
import { fetchBlogPostBySlug, type SanityBlogPost } from "@/lib/sanity";
import { HOME } from "@/lib/site";
import { formatMonth, imageOg, imageOriginal, imageSrcSet, writingBySlug, writingPosts } from "@/lib/writing";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2";

type Status = "loading" | "ready" | "failed" | "not-found";

/** Grey bars where the body will be, sized like paragraphs so the page doesn't jump. */
const BodySkeleton = () => (
  <div aria-hidden className="flex animate-pulse flex-col gap-6">
    {[100, 96, 88, 100, 72, 94, 100, 60].map((w, i) => (
      <div key={i} className="flex flex-col gap-2.5">
        <div className="h-3.5 rounded bg-v3-sheet" style={{ width: `${w}%` }} />
        <div className="h-3.5 rounded bg-v3-sheet" style={{ width: `${Math.max(40, w - 18)}%` }} />
        <div className="h-3.5 w-1/2 rounded bg-v3-sheet" />
      </div>
    ))}
  </div>
);

/**
 * /blog/:slug: one post, on the same light sheet and vertical rule as the case studies.
 * For posts listed in src/lib/writing.ts the header (title, topic, date, reading time) is in
 * the build, so search engines and link previews see it; the body loads from Sanity.
 * Posts published in Sanity but not listed yet still work, with the header filled in once
 * the post loads. A dark hand-off to the next post closes the page.
 */
const BlogPost = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const known = writingBySlug.get(slug);
  const [post, setPost] = useState<SanityBlogPost | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let alive = true;
    setPost(null);
    setStatus("loading");
    fetchBlogPostBySlug(slug)
      .then((live) => {
        if (!alive) return;
        setPost(live);
        setStatus(live ? "ready" : "not-found");
      })
      .catch(() => alive && setStatus("failed"));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (status === "not-found" || (status === "failed" && !known)) return <Navigate to="/404" replace />;

  const title = known?.title ?? post?.title;
  const topic = known?.topic ?? post?.category;
  const month = known ? formatMonth(known.date) : post?.publishedAt;
  const minutes = known ? `${known.minutes} min read` : post?.readTime;
  const standfirst = known?.line ?? post?.excerpt;

  // The post's summary graphic: from the build for listed posts, from Sanity otherwise.
  const graphic = known
    ? { src: imageOriginal(known.image), srcSet: imageSrcSet(known.image), full: imageOriginal(known.image) }
    : post?.imageUrl
      ? { src: `${post.imageUrl}?w=1200&auto=format&q=80`, srcSet: undefined, full: post.imageUrl }
      : null;

  // The next post down the list (older), wrapping to the newest.
  const at = writingPosts.findIndex((p) => p.slug === slug);
  const next = writingPosts[(at + 1) % writingPosts.length];

  return (
    <div className="min-h-screen bg-v3-paper font-grotesk text-v3-ink">
      <SEO
        title={`${title ?? "Writing"} | Harsh Deep Singh`}
        description={standfirst ?? "A post by Harsh Deep Singh, product manager."}
        path={`/blog/${slug}`}
        image={known ? imageOg(known.image) : "/og/home.png"}
        type="article"
        jsonLd={
          title
            ? {
                "@context": "https://schema.org",
                "@type": "Article",
                headline: title,
                description: standfirst,
                ...(known ? { datePublished: known.date, image: imageOriginal(known.image) } : {}),
                author: { "@type": "Person", name: "Harsh Deep Singh" },
              }
            : undefined
        }
      />
      <Nav home={HOME} solid />

      <main>
        <header className="px-[var(--v3-gutter)] pb-12 pt-28 md:pt-32">
          <Link to="/writing" className={`text-[15px] text-v3-label transition-colors hover:text-v3-ink ${focus}`}>
            &larr; Writing
          </Link>

          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-0">
            <div className="md:border-r md:border-v3-ink md:pr-[var(--v3-gutter)]">
              {title ? (
                <h1 className="text-[clamp(34px,3.8vw,64px)] font-normal leading-[1.02] tracking-[-0.04em]">{title}</h1>
              ) : (
                <div aria-hidden className="flex animate-pulse flex-col gap-3">
                  <div className="h-12 w-full rounded bg-v3-sheet" />
                  <div className="h-12 w-2/3 rounded bg-v3-sheet" />
                </div>
              )}
            </div>
            <div className="flex flex-col justify-end gap-6 md:pl-[var(--v3-gutter)]">
              {standfirst && (
                <p className="max-w-[46ch] border-l-2 border-v3-violet pl-4 text-[clamp(19px,1.6vw,23px)] leading-snug">
                  {standfirst}
                </p>
              )}
              {title && (
                <p className="text-[13px] text-v3-label">
                  {topic} &nbsp;·&nbsp; {month} &nbsp;·&nbsp; {minutes}
                </p>
              )}
            </div>
          </div>
        </header>

        {/* The summary graphic stays in view left of the rule; the body reads right of it. */}
        <div className="relative px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)]">
          <span aria-hidden className="absolute bottom-[clamp(72px,12vh,140px)] left-1/2 top-0 hidden w-px bg-v3-ink md:block" />
          <div className="grid border-t border-v3-hairline md:grid-cols-2">
            {graphic && (
              <aside className="pt-8 md:pr-[var(--v3-gutter)] md:pt-14">
                <a
                  href={graphic.full}
                  target="_blank"
                  rel="noreferrer"
                  className={`group block md:sticky md:top-[104px] ${focus}`}
                >
                  <span className="block overflow-hidden rounded-[16px] border border-v3-hairline bg-white">
                    <img
                      src={graphic.src}
                      srcSet={graphic.srcSet}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      width={1536}
                      height={1024}
                      alt={`The post on one page: a summary graphic for “${title ?? "this post"}”`}
                      decoding="async"
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </span>
                  <span className="mt-3 flex items-center justify-between text-[13px] text-v3-label transition-colors group-hover:text-v3-ink">
                    <span>The post on one page</span>
                    <span>
                      Open full size <span aria-hidden>&#8599;</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </span>
                </a>
              </aside>
            )}
            <article className="pt-10 md:col-start-2 md:max-w-[68ch] md:pl-[var(--v3-gutter)] md:pt-14">
              {status === "ready" && post ? (
                <PortableText blocks={post.body} />
              ) : status === "failed" ? (
                <p className="text-[18px] leading-relaxed text-v3-label">
                  This post didn&rsquo;t load. Check your connection and{" "}
                  <button type="button" onClick={() => window.location.reload()} className={`text-v3-violet underline underline-offset-4 ${focus}`}>
                    try again
                  </button>
                  .
                </p>
              ) : (
                <>
                  <span className="sr-only" role="status">
                    Loading the post
                  </span>
                  <BodySkeleton />
                </>
              )}
            </article>
          </div>
        </div>

        {next && next.slug !== slug && (
          <section className="bg-v3-stage px-[var(--v3-gutter)] py-[clamp(72px,12vh,140px)] text-v3-mist">
            <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">Next post</p>
            <Link
              to={`/blog/${next.slug}`}
              className="group mt-4 inline-flex max-w-[26ch] items-baseline text-[clamp(34px,4.6vw,76px)] font-medium leading-[1] tracking-[-0.045em] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage"
            >
              <span>
                {next.title}
                <span aria-hidden className="ml-3 inline-block text-v3-violet transition-transform group-hover:translate-x-3">
                  &rarr;
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-[52ch] text-[17px] text-v3-dim">{next.line}</p>
            <Link
              to="/writing"
              className="mt-12 inline-block text-[15px] text-v3-dim transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage"
            >
              &larr; All writing
            </Link>
          </section>
        )}
      </main>
      <Bye home={HOME} />
    </div>
  );
};

export default BlogPost;
