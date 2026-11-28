import { Helmet } from "react-helmet-async";
// Self-hosted fonts: no third-party request, no layout shift from a late swap.
import "@fontsource-variable/host-grotesk";
import "@fontsource/gabarito/800.css";

import Nav from "@/components/v3/Nav";
import Opening from "@/components/v3/Opening";

/**
 * Work-in-progress v3 homepage (docs/redesign-plan.md). Built section by section at /v3 and
 * kept out of search until it replaces "/".
 */
const V3 = () => (
  <div className="min-h-screen bg-v3-stage">
    <Helmet>
      <title>Harsh Deep Singh — Senior Product Manager (preview)</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <Nav />
    <main>
      <Opening />
    </main>
  </div>
);

export default V3;
