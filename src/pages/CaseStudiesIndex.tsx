import { Link } from "react-router-dom";

import SEO from "@/components/SEO";
import Bye from "@/components/v3/Bye";
import Nav from "@/components/v3/Nav";
import { Card } from "@/components/v3/SelectedWork";
import { labProjects } from "@/lib/lab";
import { HOME } from "@/lib/site";
import { workCards } from "@/lib/work";

/**
 * /case-studies: every case study on one light sheet, plus the two AI products.
 * The homepage's sideways track is the showpiece; this is the plain, linkable list.
 */
const CaseStudiesIndex = () => (
  <div className="min-h-screen bg-v3-paper font-grotesk text-v3-ink">
    <SEO
      title="Case studies | Harsh Deep Singh"
      description="Five product case studies from Internshala, from the first funnel rebuild to the AI-led product that replaced a shut-down line, plus two AI products built solo."
      path="/case-studies"
      image="/og/case-studies.png"
    />
    <Nav home={HOME} solid />

    <main className="px-[var(--v3-gutter)] pb-[clamp(72px,12vh,140px)] pt-28 md:pt-32">
      <div className="grid items-end gap-6 border-t border-v3-ink pt-6 md:grid-cols-2 md:gap-0">
        <h1 className="text-[clamp(44px,6vw,96px)] font-normal leading-[0.95] tracking-[-0.045em] md:pr-[var(--v3-gutter)] md:text-right">
          Case studies<span className="text-v3-violet">.</span>
        </h1>
        <p className="max-w-[44ch] text-[16px] leading-relaxed text-v3-label md:pl-[var(--v3-gutter)]">
          Five products at Internshala, in the order the story ran. Each opens with a 60-second
          summary.
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-4">
        {workCards.map((card, i) => (
          <Card key={card.slug} card={card} index={i} pinned={false} />
        ))}
      </div>

      <section aria-labelledby="lab-list" className="mt-[clamp(64px,10vh,120px)]">
        <h2 id="lab-list" className="border-t border-v3-ink pt-6 text-[clamp(28px,3vw,44px)] font-normal tracking-[-0.035em]">
          And two AI products, built solo
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {labProjects.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/lab/${p.slug}`}
                className="group flex h-full flex-col gap-3 rounded-[24px] bg-v3-stage p-7 text-v3-mist transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-4"
              >
                <span className="text-[clamp(36px,4vw,60px)] font-medium leading-none tracking-[-0.05em] text-white">
                  {p.name}
                  <span className="text-v3-violet">.</span>
                </span>
                <span className="text-[17px] leading-snug">{p.tagline}</span>
                <span className="mt-auto pt-4 text-[14px] text-v3-dim group-hover:text-white">
                  How it was built &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
    <Bye home={HOME} />
  </div>
);

export default CaseStudiesIndex;
