/** Local preview that mirrors WordPress URLs: assets under the uploads base, pages at their paths. */
import {createReadStream, existsSync, readFileSync, statSync} from "node:fs";
import {createServer} from "node:http";
import {dirname, extname, join} from "node:path";
import {fileURLToPath} from "node:url";

import {previewSlots} from "./preview-slots.mjs";

const dist = join(dirname(fileURLToPath(import.meta.url)), "../dist");
const site = JSON.parse(readFileSync(join(dist, "site.json"), "utf8"));
const byPath = Object.fromEntries(
  Object.entries(site.pages)
    .filter(([, p]) => p.path && !["post"].includes(p.wp))
    .map(([k, p]) => [p.path, k]),
);
const types = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".json": "application/json",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let file;

  if (url.startsWith(site.base)) file = join(dist, url.slice(site.base.length));
  else if (url.startsWith("/__/"))
    file = join(dist, "preview", url.slice(4).replace(/\/$/, ""), "index.html");
  else if (url.startsWith("/blog/") && url !== "/blog/")
    file = join(dist, "preview", "post", "index.html");
  else file = join(dist, "preview", byPath[url] ?? "notfound", "index.html");
  if (!existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404).end("not found");

    return;
  }
  res.writeHead(200, {"content-type": types[extname(file)] ?? "application/octet-stream"});
  if (file.endsWith("index.html")) {
    const key = file.split("/").at(-2);
    const html = readFileSync(file, "utf8").replace(
      /<!--BL:([a-z-]+)-->/g,
      (_, name) => previewSlots[key]?.[name] ?? "",
    );

    res.end(html);

    return;
  }
  createReadStream(file).pipe(res);
}).listen(Number(process.env.PORT ?? 5181), "127.0.0.1");
