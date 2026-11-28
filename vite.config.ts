import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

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
    // previews get real HTML. /writing prerenders its empty state and fetches Sanity posts
    // after load; /404 becomes dist/404.html, which Vercel serves for unknown URLs.
    // Individual blog posts are Sanity-backed, so they get the empty shell instead
    // (scripts/make-spa-shell.mjs + the /blog rewrite in vercel.json).
    includedRoutes: () => [
      "/",
      "/case-studies",
      ...CASE_STUDY_SLUGS.map((slug) => `/case-studies/${slug}`),
      ...LAB_SLUGS.map((slug) => `/lab/${slug}`),
      "/about",
      "/writing",
      "/404",
    ],
  },
}));
