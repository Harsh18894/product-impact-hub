import { Link } from "react-router-dom";

import SEO from "@/components/SEO";
import Nav from "@/components/v3/Nav";
import { HOME } from "@/lib/site";

const focus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage";

/** 404, in the site's dark "voice" style. */
const NotFound = () => (
  <div className="flex min-h-screen flex-col bg-v3-stage font-grotesk text-v3-mist">
    <SEO title="Page not found | Harsh Deep Singh" description="This page doesn't exist." path="/404" noindex />
    <Nav home={HOME} />
    <main className="flex flex-1 flex-col justify-center px-[var(--v3-gutter)] py-32">
      <p className="text-[13px] uppercase tracking-[0.08em] text-v3-dim">404</p>
      <h1 className="mt-4 font-display text-[clamp(84px,18vw,280px)] font-extrabold leading-[0.85] tracking-[-0.045em] text-white">
        Lost<span className="text-v3-violet">.</span>
      </h1>
      <p className="mt-6 max-w-[40ch] text-[18px] text-v3-dim">
        That page doesn&rsquo;t exist, or it moved in the redesign.
      </p>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[16px]">
        <Link to={HOME} className={`rounded-full bg-v3-violet px-5 py-2.5 font-medium text-white ${focus}`}>
          Back to the homepage
        </Link>
        <Link to="/case-studies" className={`py-2.5 text-v3-dim transition-colors hover:text-white ${focus}`}>
          See the case studies &rarr;
        </Link>
      </div>
    </main>
  </div>
);

export default NotFound;
