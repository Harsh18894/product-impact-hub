import { useEffect, useLayoutEffect } from "react";
import { Outlet, useLocation, useNavigationType } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";

/**
 * Client-side navigation keeps the window where it was, so without this a case study opened
 * from the bottom of the homepage would open at its own bottom. On every new page:
 * - with a #hash, jump to that section;
 * - otherwise start at the top.
 * Back/forward (POP) is left to the browser, so returning to a page lands where you were.
 * "instant" overrides the stylesheet's smooth scrolling, which would otherwise animate
 * the whole page from its old position.
 */
// useLayoutEffect runs before paint (no flash at the old position) but warns when pages are
// pre-rendered on the server, where there is nothing to scroll; fall back to useEffect there.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useIsoLayoutEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

const Layout = () => (
  <MotionConfig reducedMotion="user">
    <ScrollManager />
    <Outlet />
    <Analytics />
  </MotionConfig>
);

export default Layout;
