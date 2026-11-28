// postbuild step: writes dist/spa.html, an app shell with no prerendered page in it.
// Routes that can't be prerendered (Sanity blog posts, see vercel.json) are served this
// instead of another page's HTML, so they never flash the wrong page while the app loads.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");

const html = await readFile(path.join(distDir, "index.html"), "utf-8");

const shell = html
  // Drop the homepage's per-page head tags (title, description, OG, JSON-LD); the app
  // sets the right ones for the page it renders.
  .replace(/<(title|meta|link|script)\b[^>]*data-rh="true"[^>]*>(?:[\s\S]*?<\/\1>)?/g, "")
  // Empty the app root, keeping the element itself.
  .replace(/(<div id="root"[^>]*>)[\s\S]*?(<\/div>\s*<script)/, "$1$2");

if (shell === html || !/<div id="root"[^>]*><\/div>/.test(shell)) {
  throw new Error("make-spa-shell: could not find and empty the #root container in dist/index.html");
}

await writeFile(path.join(distDir, "spa.html"), shell, "utf-8");
console.log("Wrote spa.html");
