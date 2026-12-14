#!/usr/bin/env node
// npm run build:static            -> preview export (noindex) into out/
// npm run build:static -- --production -> export for the live domain (indexable)
//
// Builds plain HTML for the Cloudways PHP stack (Apache), then:
// 1. The export writes the RSS route as a file named "feed" with no extension. Apache cannot serve that at /feed/,
//    so it becomes out/feed.xml and static-host/.htaccess maps /feed/ to it.
// 2. Copies static-host/.htaccess into out/ (kept outside public/ so a Node host never serves it).
//    For --production the X-Robots-Tag noindex line is removed from the copy.
// Works the same in PowerShell, cmd and Git Bash (no inline VAR=1 syntax).
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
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

const feed = join(out, "feed");
if (existsSync(feed) && statSync(feed).isFile()) renameSync(feed, join(out, "feed.xml"));

let htaccess = readFileSync(join(root, "static-host", ".htaccess"), "utf8");
if (production) htaccess = htaccess.replace(/^.*X-Robots-Tag.*\n/m, "");
writeFileSync(join(out, ".htaccess"), htaccess);

console.log(`\nbuild:static done (${production ? "PRODUCTION, indexable" : "preview, noindex"}).`);
console.log("Upload everything INSIDE out/ (including the hidden .htaccess) to public_html/.");
