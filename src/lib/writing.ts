/**
 * The published posts, kept here so the homepage section, /writing and each post's header
 * render as real HTML before Sanity answers. Titles and dates are copied from Sanity; the
 * topic and one-line summary are written from each post's opening; minutes = words / 220.
 * The post body still comes from Sanity, and the summary graphics from Sanity's image CDN.
 * A post published in Sanity but missing here still shows on /writing (with a plain summary)
 * once the live list loads; add it here to give it a topic, a line and its graphic.
 */
export interface WritingPost {
  slug: string;
  title: string;
  topic: string;
  line: string;
  minutes: number;
  /** ISO date from Sanity's publishedAt. */
  date: string;
  /** The post's summary graphic: the Sanity image asset id (all are 1536 × 1024 PNGs). */
  image: string;
  /** Shown on the homepage. Keep it to three. */
  featured?: boolean;
}

export const writingPosts: WritingPost[] = [
  {
    slug: "pw-fintech",
    title: "Why PhysicsWallah’s Fintech Push Shows Edtech Is Searching for a Second Revenue Engine",
    topic: "Edtech · Monetization",
    line: "A ₹120 crore NBFC bet says selling courses is no longer enough, and what that means for anyone building next to a big-ticket purchase.",
    minutes: 7,
    date: "2026-06-18",
    image: "bdca9778195c2be982347d4d059f8e9f3e3ffdcb",
    featured: true,
  },
  {
    slug: "ai-observability",
    title: "Why AI Agents Need Dashboards Before They Need More Autonomy",
    topic: "AI products",
    line: "An agent can complete every step and still fail the user. Why visibility has to come before autonomy.",
    minutes: 9,
    date: "2026-06-12",
    image: "0de1388f51b943d847f2f9d1b31a5f5cde457eae",
    featured: true,
  },
  {
    slug: "google-search-actions",
    title: "Why Google Search’s biggest product shift is not AI Answers, but AI actions",
    topic: "AI · Search",
    line: "Search is learning to act, not just answer, and that rewires how discovery and conversion work.",
    minutes: 8,
    date: "2026-06-05",
    image: "85f33aefbb590bd471e656f308e8c8bb2145812d",
  },
  {
    slug: "notion-ai-agent",
    title: "Why Notion’s Agent Platform Is a Bigger Product Shift Than Another AI Writing Assistant",
    topic: "AI · SaaS platforms",
    line: "Notion’s developer platform makes AI agents teammates you assign work to, not a faster writing tool.",
    minutes: 8,
    date: "2026-05-24",
    image: "ccb5891be449fe6ff9d4c823cb96188d116155f3",
  },
  {
    slug: "swiggy-toing-store",
    title: "Why Swiggy’s Growth Signal Says Affordability Is Beating Speed in Food Delivery",
    topic: "Consumer · Pricing",
    line: "Swiggy’s fastest food growth in nearly four years came from a ₹99 meal, not 10-minute delivery.",
    minutes: 8,
    date: "2026-05-20",
    image: "1dfa94fd577c031686f37513db1d4a9a06d7ee1d",
  },
  {
    slug: "chatgpt-ads",
    title: "Can ChatGPT Show Ads Without Damaging User Trust?",
    topic: "AI · Monetization",
    line: "Ads inside an assistant change how users read every answer. The trust problem behind OpenAI’s ad pilot.",
    minutes: 7,
    date: "2026-05-20",
    image: "bcd011b3d6450d056850f35a9a6d41e88d06bcfd",
    featured: true,
  },
  {
    slug: "ai-embedded-workflows",
    title: "Why AI Agents Are Moving From Chat Windows to Embedded Workflows",
    topic: "AI products",
    line: "Chat was the training wheels. Why AI is moving out of the chat window and into the work itself.",
    minutes: 8,
    date: "2026-05-14",
    image: "51140efdd11c1bb5ddb565286ee8e54557aed3da",
  },
];

export const writingBySlug = new Map(writingPosts.map((p) => [p.slug, p]));

export const formatMonth = (iso: string) =>
  new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

const SANITY_IMAGES = "https://cdn.sanity.io/images/oghsj01f/production";

/** The original image, full size, as uploaded. */
export const imageOriginal = (id: string) => `${SANITY_IMAGES}/${id}-1536x1024.png`;

/** A resized copy in WebP/AVIF where the browser supports it. */
export const imageAt = (id: string, width: number) => `${imageOriginal(id)}?w=${width}&auto=format&q=80`;

/** srcset for the summary graphic at the widths it is shown. */
export const imageSrcSet = (id: string) =>
  [480, 800, 1200, 1536].map((w) => `${imageAt(id, w)} ${w}w`).join(", ");

/** A 1200 × 630 link-preview crop that keeps the headline at the top of the graphic. */
export const imageOg = (id: string) => `${imageOriginal(id)}?w=1200&h=630&fit=crop&crop=top&fm=jpg&q=85`;
