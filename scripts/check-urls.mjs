#!/usr/bin/env node
// Requests every URL from crawl/inventory.csv against a local server and compares with what we expect.
// Usage: npm run check:urls -- http://localhost:3100
import { readFileSync, writeFileSync } from "node:fs";
const base = (process.argv[2] || "http://localhost:3100").replace(/\/+$/, "");
const csv = readFileSync(new URL("../../crawl/inventory.csv", import.meta.url), "utf8").trim().split("\n");
const parse = (line) => { const out = []; let cur = "", q = false; for (const c of line) { if (c === '"') q = !q; else if (c === "," && !q) { out.push(cur); cur = ""; } else cur += c; } out.push(cur); return out; };
const head = parse(csv[0]);
const rows = csv.slice(1).map((l) => Object.fromEntries(parse(l).map((v, i) => [head[i], v])));
// Expected result on the new site: [status, location] (location path only).
const EXPECT = {
  "/": [200], "/rich-pay-tek-tai-vo-oanh-tp-hcm/": [200], "/category/uncategorized/": [200],
  "/author/richtechcenter/": [410],
  "/rich-pay-tek-tai-vo-oanh-tp-hcm": [301, "/rich-pay-tek-tai-vo-oanh-tp-hcm/"],
  "/?page_id=13": [301, "/"], "/?p=66": [301, "/rich-pay-tek-tai-vo-oanh-tp-hcm/"], "/?cat=1": [301, "/category/uncategorized/"], "/?author=1": [301, "/"], "/?s=rich": [301, "/"],
  "/feed/": [200], "/comments/feed/": [301, "/feed/"], "/rich-pay-tek-tai-vo-oanh-tp-hcm/feed/": [301, "/feed/"], "/category/uncategorized/feed/": [301, "/feed/"], "/author/richtechcenter/feed/": [410],
  "/wp-sitemap.xml": [301, "/sitemap.xml"], "/sitemap.xml": [200], "/wp-sitemap-posts-post-1.xml": [301, "/sitemap.xml"], "/wp-sitemap-posts-page-1.xml": [301, "/sitemap.xml"], "/wp-sitemap-taxonomies-category-1.xml": [301, "/sitemap.xml"], "/wp-sitemap-users-1.xml": [301, "/sitemap.xml"],
  "/robots.txt": [200], "/2026/12/": [301, "/"], "/page/2/": [301, "/"], "/favicon.ico": [307, "/images/favicon-192-150x150.png"],
  "/wp-json/wp/v2/users": [404], "/xmlrpc.php": [404], "/wp-login.php": [404], "/sample-page/": [404], "/hello-world/": [404], "/vi/": [404], "/en/": [404],
};
let bad = 0; const out = ["url,live_status,live_redirect,local_status,local_redirect,expected,result"];
for (const r of rows) {
  const path = r.url.replace("https://richpaytek.com", "");
  const res = await fetch(base + path, { redirect: "manual" });
  const loc = (res.headers.get("location") || "").replace(base, "").replace("https://richpaytek.com", "");
  const exp = EXPECT[path];
  const pass = exp && res.status === exp[0] && (exp[1] === undefined || loc === exp[1]);
  if (!pass) bad++;
  console.log((pass ? "ok  " : "FAIL") + " " + path.padEnd(42) + " live " + r.live_status.padEnd(4) + " local " + res.status + (loc ? " -> " + loc : ""));
  out.push([r.url, r.live_status, r.live_redirect, res.status, loc, exp ? exp.join(" ") : "?", pass ? "ok" : "FAIL"].join(","));
}
writeFileSync(new URL("../../qc/url-status.csv", import.meta.url), out.join("\n") + "\n");
console.log("\n" + rows.length + " URLs, " + (bad ? bad + " FAIL" : "all as expected") + ". Saved qc/url-status.csv");
process.exit(bad ? 1 : 0);
