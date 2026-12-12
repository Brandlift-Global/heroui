import {readFileSync, rmSync, writeFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "../dist");
const {render} = await import(pathToFileURL(join(dist, "server/entry-server.js")).href);

const html = render();

writeFileSync(join(dist, "home2.html"), html);
rmSync(join(dist, "server"), {force: true, recursive: true});

const preview = readFileSync(join(dist, "../preview.html"), "utf8").replace("<!--app-->", html);

writeFileSync(join(dist, "index.html"), preview);
process.stdout.write(`prerendered ${(html.length / 1024).toFixed(1)} KiB\n`);
