#!/usr/bin/env node
// npm run build:static                   -> preview export (noindex) into out/
// npm run build:static -- --production   -> export for the live domain (indexable)
//
// Builds plain HTML for the Cloudways app (nginx + PHP; .htaccess is not read there), then lays out out/ for
// static-host/index.php, the front controller that does the redirects, 410s, feed and 404:
// 1. Every page (out/index.html, out/<route>/index.html + index.txt) moves to out/_pages/<route>/.
//    nginx then finds no folder for a page URL, so it never makes its own http:// slash redirect,
//    and every page request reaches index.php.
// 2. The RSS route (exported as a file named "feed") becomes out/feed.xml, served at /feed/ by index.php.
// 3. out/404/ is dropped (index.php serves 404.html with status 404).
// 4. static-host/index.php and .htaccess are copied in. --production sets ALLOW_INDEX = true.
// Works the same in PowerShell, cmd and Git Bash (no inline VAR=1 syntax).
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = join(root, "out");
const production = process.argv.includes("--production");

rmSync(out, { recursive: true, force: true });
const env = { ...process.env, STATIC_EXPORT: "1", ...(production ? { NEXT_PUBLIC_ALLOW_INDEX: "1" } : {}) };
const nextBin = join(root, "node_modules", "next", "dist", "bin", "next");
const r = spawnSync(process.execPath, [nextBin, "build"], { cwd: root, env, stdio: "inherit" });
if (r.status !== 0) process.exit(r.status ?? 1);

const pages = join(out, "_pages");
mkdirSync(pages);
// Folders that are assets, not pages.
const KEEP = new Set(["_next", "_pages", "images", "fonts", "404"]);
for (const name of readdirSync(out)) {
  const p = join(out, name);
  if (KEEP.has(name) || !statSync(p).isDirectory()) continue;
  renameSync(p, join(pages, name));
}
for (const f of ["index.html", "index.txt"]) if (existsSync(join(out, f))) renameSync(join(out, f), join(pages, f));
rmSync(join(out, "404"), { recursive: true, force: true });

const feed = join(out, "feed");
if (existsSync(feed) && statSync(feed).isFile()) renameSync(feed, join(out, "feed.xml"));

// A real favicon.ico: nginx often answers /favicon.ico itself without asking PHP.
cpSync(join(root, "public", "images", "favicon-192.png"), join(out, "favicon.ico"));

let php = readFileSync(join(root, "static-host", "index.php"), "utf8");
if (production) php = php.replace("const ALLOW_INDEX = false;", "const ALLOW_INDEX = true;");
writeFileSync(join(out, "index.php"), php);
cpSync(join(root, "static-host", ".htaccess"), join(out, ".htaccess"));

console.log(`\nbuild:static done (${production ? "PRODUCTION, indexable" : "preview, noindex"}).`);
console.log("Upload everything INSIDE out/ (including the hidden .htaccess) to public_html/, replacing what is there.");
console.log("Delete the old page folders on the server first: category/, rich-pay-tek-tai-vo-oanh-tp-hcm/, 404/, index.html, index.txt.");
