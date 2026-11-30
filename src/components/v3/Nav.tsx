import { useEffect, useState } from "react";

// Section anchors on the v3 homepage. Targets that are not built yet simply don't scroll.
const sections = [
  { label: "Work", hash: "#work" },
  { label: "AI Lab", hash: "#lab" },
];

const RESUME_HREF = "/harsh-deep-singh-resume.pdf";

/**
 * Fixed top bar on the dark stage. Boxed wordmark from Evenkeel, violet pill from Onda.
 * Below md the links move into a full-screen overlay.
 * `home` is the homepage path for pages other than the homepage (i.e. "/"), so the
 * section links still land on the right section; on the homepage itself it stays empty.
 * `solid` keeps the dark bar on from the top, for pages that open on a light sheet.
 */
const Nav = ({ home = "", solid = false }: { home?: string; solid?: boolean }) => {
  const links = [
    ...sections.map((s) => ({ label: s.label, href: `${home}${s.hash}` })),
    { label: "Writing", href: "/writing" },
    { label: "About", href: "/about" },
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-v3-violet focus-visible:ring-offset-2 focus-visible:ring-offset-v3-stage";

  // The phone menu is rendered beside the header, not inside it: once the page has scrolled,
  // the header's backdrop blur makes it the containing block for anything `fixed` inside it,
  // which shrank the menu's background to the 64px bar. While the menu is open the bar is solid.
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 font-grotesk text-v3-mist transition-colors duration-300 ${
          open ? "bg-v3-stage" : scrolled || solid ? "bg-v3-stage/95 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="flex h-16 items-center justify-between gap-6 px-[var(--v3-gutter)] md:h-[72px]"
        >
          <a
            href={home || "#top"}
            className={`border border-v3-mist/80 px-2.5 py-1 text-[15px] font-semibold leading-none tracking-tight ${focusRing}`}
          >
            Harsh Deep Singh
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[15px] text-v3-dim transition-colors hover:text-v3-mist ${focusRing}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={RESUME_HREF}
              download
              className={`text-[15px] text-v3-dim transition-colors hover:text-v3-mist ${focusRing}`}
            >
              Résumé
            </a>
            <a
              href={`${home}#contact`}
              className={`rounded-full bg-v3-violet px-5 py-2.5 text-[15px] font-medium text-white transition-transform hover:-translate-y-0.5 ${focusRing}`}
            >
              Let&rsquo;s talk
            </a>
          </div>

          <button
            type="button"
            className={`rounded-full border border-v3-mist/40 px-4 py-2 text-sm md:hidden ${focusRing}`}
            aria-expanded={open}
            aria-controls="v3-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      {open && (
        <div
          id="v3-menu"
          className="fixed inset-0 z-40 flex flex-col gap-2 overflow-y-auto bg-v3-stage px-[var(--v3-gutter)] pb-10 pt-24 font-grotesk text-v3-mist md:hidden"
        >
          {[...links, { label: "Let’s talk", href: `${home}#contact` }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-display text-5xl font-extrabold tracking-tight ${focusRing}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={RESUME_HREF}
            download
            onClick={() => setOpen(false)}
            className={`mt-6 text-lg text-v3-dim ${focusRing}`}
          >
            Download résumé ↓
          </a>
        </div>
      )}
    </>
  );
};

export default Nav;
