// Social preview (OG) card generator. Re-run manually when copy changes:
//   npm run generate-og-images
// Each card is a small HTML page rendered to a 1200×630 PNG by headless Chrome, so the cards
// use the site's real fonts (self-hosted, from node_modules) and the real portrait.
// Chrome is found automatically on macOS and Linux; set CHROME_PATH to override.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "og");

const WIDTH = 1200;
const HEIGHT = 630;

const fileUrl = (relative) => pathToFileURL(path.join(root, relative)).href;
const FONTS = {
  grotesk: fileUrl("node_modules/@fontsource-variable/host-grotesk/files/host-grotesk-latin-wght-normal.woff2"),
  display: fileUrl("node_modules/@fontsource/gabarito/files/gabarito-latin-800-normal.woff2"),
};
const PORTRAIT = fileUrl("public/portrait-circle.webp");

// Card copy. Case-study numbers mirror src/lib/work.ts; change both together.
const cards = [
  { file: "home", kind: "name" },
  { file: "about", kind: "about" },
  {
    file: "case-studies",
    kicker: "Selected work",
    title: "Five product case studies, and the calls I got wrong",
  },
  {
    file: "growth-funnel-overhaul",
    kicker: "Case study · Conversion",
    title: "The growth funnel",
    before: "0.05%",
    after: "2%",
    label: "payment rate",
  },
  {
    file: "placement-guarantee-courses",
    kicker: "Case study · Product–market fit",
    title: "Placement Guarantee Courses",
    before: "60–80",
    after: "1,000+",
    label: "payments a month",
  },
  {
    file: "rebuilding-the-learning-experience",
    kicker: "Case study · Engagement",
    title: "The learning experience",
    before: "70%",
    after: "99%",
    label: "start the first module",
  },
  {
    file: "competency-guardrails",
    kicker: "Case study · Quality vs. volume",
    title: "Competency guardrails",
    before: "5–6",
    after: "15–20",
    label: "placements a month",
  },
  {
    file: "career-launchpad",
    kicker: "Case study · 0→1 monetization",
    title: "Career Launchpad",
    after: "1,000",
    label: "paid learners in 2 months",
  },
  {
    file: "lab-hachi",
    kicker: "AI product · solo build",
    title: "Hachi",
    line: "Your career pal: a free AI career coach that shows where your experience can take you.",
  },
  {
    file: "lab-gist",
    kicker: "AI product · solo build",
    title: "Gist",
    line: "A product-intelligence copilot that shows its work.",
  },
];

const escapeHtml = (text = "") =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const base = `
@font-face { font-family: "Grotesk"; src: url("${FONTS.grotesk}") format("woff2"); font-weight: 300 800; }
@font-face { font-family: "Display"; src: url("${FONTS.display}") format("woff2"); font-weight: 800; }
* { margin: 0; box-sizing: border-box; }
html, body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
body { background: #0d0c11; color: #efeef4; font-family: "Grotesk", sans-serif; padding: 56px 64px;
  display: flex; flex-direction: column; }
.top { display: flex; justify-content: space-between; align-items: center; font-size: 22px; }
.mark { border: 1.5px solid #efeef4; padding: 6px 12px 7px; font-weight: 600; letter-spacing: -0.01em; }
.kicker { color: #aaa7b4; }
.dot { color: #6c3cff; }
.bottom { margin-top: auto; }
h1 { font-weight: 500; letter-spacing: -0.045em; line-height: 0.95; color: #fff; }
.stat { display: flex; align-items: flex-end; justify-content: space-between; gap: 48px; }
.after { white-space: nowrap; font-weight: 500; letter-spacing: -0.055em; line-height: 0.85; color: #6c3cff; }
.before { position: relative; display: inline-block; font-size: 34px; color: #aaa7b4; }
.before::after { content: ""; position: absolute; left: -4px; right: -4px; top: 56%; height: 3px; background: #d12a1e; }
.label { margin-top: 10px; font-size: 24px; color: #aaa7b4; text-align: right; }
`;

const page = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${inner}</body></html>`;

const top = (kicker) =>
  `<div class="top"><span class="mark">Harsh Deep Singh</span>${kicker ? `<span class="kicker">${escapeHtml(kicker)}</span>` : ""}</div>`;

const render = (card) => {
  if (card.kind === "name") {
    return page(`${top("Product Manager · 0→1, monetization & AI")}
      <img src="${PORTRAIT}" style="position:absolute;top:130px;right:64px;width:200px;height:200px;border-radius:50%;object-fit:cover" />
      <div class="bottom" style="font-family:Display;font-weight:800;font-size:64px;letter-spacing:-0.03em;line-height:1;color:#aaa7b4;margin-bottom:6px">Meet</div>
      <div style="display:flex;align-items:baseline">
        <span style="font-family:Display;font-weight:800;font-size:250px;letter-spacing:-0.045em;line-height:0.8;color:#fff">Harsh</span>
        <span style="display:inline-block;width:40px;height:40px;border-radius:50%;background:#6c3cff;margin-left:10px"></span>
      </div>
      <p style="margin-top:34px;font-size:30px;line-height:1.25;max-width:30ch">I took a product that had already failed once to a peak of ₹2 crore a month, then built the AI-led one that replaced it.</p>`);
  }
  if (card.kind === "about") {
    return page(`${top("About")}
      <div class="bottom" style="display:flex;align-items:flex-end;justify-content:space-between;gap:48px">
        <div>
          <h1 style="font-size:104px">Harsh Deep Singh<span class="dot">.</span></h1>
          <p style="margin-top:24px;font-size:28px;color:#aaa7b4;max-width:32ch">Engineer, teacher, product manager. Six years taking product lines through PMF, growth, decline and rebuild.</p>
        </div>
        <img src="${PORTRAIT}" style="width:230px;height:230px;border-radius:50%;object-fit:cover;flex:none" />
      </div>`);
  }
  if (card.after) {
    return page(`${top(card.kicker)}
      <div class="bottom stat">
        <h1 style="font-size:84px;max-width:11ch">${escapeHtml(card.title)}<span class="dot">.</span></h1>
        <div style="text-align:right">
          ${card.before ? `<span class="before">${escapeHtml(card.before)}</span>` : ""}
          <div class="after" style="font-size:${card.after.length <= 4 ? 168 : card.after.length <= 6 ? 136 : 116}px">${escapeHtml(card.after)}</div>
          <div class="label">${escapeHtml(card.label)}</div>
        </div>
      </div>`);
  }
  return page(`${top(card.kicker)}
    <div class="bottom">
      <h1 style="font-size:${card.line ? 180 : 88}px;max-width:${card.line ? "none" : "16ch"}">${escapeHtml(card.title)}<span class="dot">.</span></h1>
      ${card.line ? `<p style="margin-top:28px;font-size:32px;line-height:1.25;max-width:34ch">${escapeHtml(card.line)}</p>` : ""}
    </div>`);
};

const findChrome = () => {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/opt/pw-browsers/chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) throw new Error("No Chrome found. Set CHROME_PATH to a Chrome or Chromium binary.");
  return found;
};

async function main() {
  const chrome = findChrome();
  const work = await mkdtemp(path.join(os.tmpdir(), "og-"));
  await mkdir(outDir, { recursive: true });
  try {
    for (const card of cards) {
      const htmlPath = path.join(work, `${card.file}.html`);
      const outPath = path.join(outDir, `${card.file}.png`);
      await writeFile(htmlPath, render(card));
      execFileSync(
        chrome,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-sandbox",
          "--hide-scrollbars",
          "--no-first-run",
          "--allow-file-access-from-files",
          `--user-data-dir=${path.join(work, "profile")}`,
          `--window-size=${WIDTH},${HEIGHT}`,
          "--force-device-scale-factor=1",
          "--virtual-time-budget=4000",
          `--screenshot=${outPath}`,
          pathToFileURL(htmlPath).href,
        ],
        { stdio: "ignore" },
      );
      console.log(`Wrote ${path.relative(root, outPath)}`);
    }
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
