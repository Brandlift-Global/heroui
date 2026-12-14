/**
 * Renders every page to static HTML for the WordPress plugin:
 *   dist/pages/<key>.html  body markup (<div id="bl-site">…</div>)
 *   dist/site.json         routes + the <head> tags each page needs
 *   dist/preview/          full documents for local screenshots (not deployed)
 */
import {mkdirSync, readFileSync, rmSync, writeFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const base = "/wp-content/uploads/bl-site/";
const manifest = JSON.parse(readFileSync(join(dist, ".vite/manifest.json"), "utf8"));
const {THEME_BOOT_SCRIPT, pages, render} = await import(
  pathToFileURL(join(dist, "server/entry-server.js")).href
);

const entry = manifest["src/entry-client.tsx"];
// cssCodeSplit:false emits one stylesheet that the manifest files under "style.css".
const css = [...(entry.css ?? []), ...(manifest["style.css"] ? [manifest["style.css"].file] : [])];
const fonts = Object.values(manifest)
  .map((m) => m.file)
  .filter((f) => f.endsWith(".woff2"));

/** Static imports of a chunk, depth-first, for modulepreload hints. */
const collect = (key, seen = new Set()) => {
  const m = manifest[key];

  if (!m || seen.has(key)) return seen;
  seen.add(key);
  (m.imports ?? []).forEach((k) => collect(k, seen));

  return seen;
};

const shared = [
  // Theme first, before any styles, so the first paint already uses the right colors.
  `<meta name="color-scheme" content="light dark">`,
  `<script>${THEME_BOOT_SCRIPT}</script>`,
  ...fonts.map(
    (f) => `<link rel="preload" href="${base}${f}" as="font" type="font/woff2" crossorigin>`,
  ),
  ...css.map((f) => `<link rel="stylesheet" href="${base}${f}">`),
  `<script type="module" src="${base}${entry.file}"></script>`,
  ...(entry.imports ?? []).map(
    (k) => `<link rel="modulepreload" href="${base}${manifest[k].file}">`,
  ),
];

mkdirSync(join(dist, "pages"), {recursive: true});
const site = {base, generated: new Date().toISOString(), head: shared, pages: {}};

for (const key of Object.keys(pages)) {
  const html = await render(key);
  const body = `<div id="bl-site" class="no-js" data-page="${key}">${html}</div>`;
  const file = key === "notfound" ? "src/pages/not-found.tsx" : `src/pages/${key}.tsx`;
  const preload = [...collect(file)]
    .map((k) => manifest[k].file)
    .map((f) => `<link rel="modulepreload" href="${base}${f}">`);

  writeFileSync(join(dist, "pages", `${key}.html`), body);
  site.pages[key] = {...pages[key], head: preload};

  const doc = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${pages[key].title} · BrandLift Global (preview)</title>${shared.join("")}${preload.join("")}</head><body>${body}</body></html>`;

  mkdirSync(join(dist, "preview", key), {recursive: true});
  writeFileSync(join(dist, "preview", key, "index.html"), doc);
  process.stdout.write(`  ${key.padEnd(14)} ${(body.length / 1024).toFixed(1)} KiB\n`);
}

writeFileSync(join(dist, "site.json"), JSON.stringify(site, null, 2));
rmSync(join(dist, "server"), {force: true, recursive: true});
