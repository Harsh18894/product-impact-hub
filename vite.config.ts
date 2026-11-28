import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

import { writingPosts } from "./src/lib/writing";

const LAB_SLUGS = ["hachi", "gist"];

const CASE_STUDY_SLUGS = [
  "career-launchpad",
  "placement-guarantee-courses",
  "growth-funnel-overhaul",
  "rebuilding-the-learning-experience",
  "competency-guardrails",
];

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssgOptions: {
    // Prerender every page whose content lives in this repo, so search engines and link
    // previews get real HTML. /404 becomes dist/404.html, which Vercel serves for unknown URLs.
    // Posts listed in src/lib/writing.ts prerender their header and load the body from Sanity;
    // a post published in Sanity but not listed there gets the empty shell instead
    // (scripts/make-spa-shell.mjs + the /blog rewrite in vercel.json).
    includedRoutes: () => [
      "/",
      "/case-studies",
      ...CASE_STUDY_SLUGS.map((slug) => `/case-studies/${slug}`),
      ...LAB_SLUGS.map((slug) => `/lab/${slug}`),
      "/about",
      "/writing",
      ...writingPosts.map((post) => `/blog/${post.slug}`),
      "/404",
    ],
  },
}));
