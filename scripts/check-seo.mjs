#!/usr/bin/env node
// Read-only SEO check. Usage: npm run check:seo -- http://localhost:3100 [--expect-site https://richpaytek.com]
// Checks every sitemap URL plus the kept archive page. Exit code 1 if anything fails.
const args = process.argv.slice(2);
const base = (args.find((a) => !a.startsWith("--")) || "http://localhost:3100").replace(/\/+$/, "");
const siteIdx = args.indexOf("--expect-site");
const SITE = (siteIdx >= 0 ? args[siteIdx + 1] : "https://richpaytek.com").replace(/\/+$/, "");
let fails = 0, warns = 0;
const fail = (u, m) => { fails++; console.log("FAIL", u, "-", m); };
const warn = (u, m) => { warns++; console.log("WARN", u, "-", m); };
const ok = (u, m) => console.log("ok  ", u, "-", m);
const get = async (p) => { const r = await fetch(base + p, { redirect: "manual" }); return { status: r.status, text: await r.text(), headers: r.headers }; };
const all = (re, s) => [...s.matchAll(re)];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const robots = await get("/robots.txt");
const blocked = /Disallow:\s*\/\s*$/m.test(robots.text);
console.log("robots.txt:", blocked ? "Disallow: / (preview mode, expected unless build:production)" : "allows crawling");
if (!blocked && !/Sitemap:/i.test(robots.text)) fail("/robots.txt", "no Sitemap line");

const sm = await get("/sitemap.xml");
if (sm.status !== 200) fail("/sitemap.xml", "status " + sm.status);
const locs = all(/<loc>([^<]+)<\/loc>/g, sm.text).map((m) => m[1]);
for (const l of locs) if (!l.startsWith(SITE + "/") || !l.endsWith("/")) fail("/sitemap.xml", "bad loc " + l);
ok("/sitemap.xml", locs.length + " URLs");
const paths = locs.map((l) => l.slice(SITE.length));
const extra = [{ p: "/category/uncategorized/", noindex: true }];

for (const { p, noindex } of [...paths.map((p) => ({ p, noindex: false })), ...extra]) {
  const r = await get(p);
  if (r.status !== 200) { fail(p, "status " + r.status); continue; }
  const h = r.text;
  const head = h.split("</head>")[0];
  const titles = all(/<title>([^<]*)<\/title>/g, head).map((m) => decode(m[1]));
  const descs = all(/<meta name="description" content="([^"]*)"/g, head).map((m) => decode(m[1]));
  const canon = all(/<link rel="canonical" href="([^"]+)"/g, head).map((m) => m[1]);
  const hl = Object.fromEntries(all(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi, head).map((m) => [m[1].toLowerCase(), m[2]]));
  const robotsMeta = (head.match(/<meta name="robots" content="([^"]+)"/) || [])[1] || "";
  const lang = (h.match(/<html[^>]*lang="([^"]+)"/) || [])[1];
  const body = h.split("<body")[1] || "";
  const bodyNoScript = body.replace(/<script[\s\S]*?<\/script>/g, "");
  const h1 = all(/<h1[\s>]/g, bodyNoScript).length;
  const imgs = all(/<img[^>]*>/g, bodyNoScript).map((m) => m[0]);
  const noAlt = imgs.filter((i) => !/alt="[^"]+"/.test(i));
  const lds = all(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, h).map((m) => m[1]);
  const url = SITE + p;

  titles.length === 1 ? (titles[0].length <= 60 ? ok(p, "title (" + titles[0].length + "): " + titles[0]) : fail(p, "title > 60 chars: " + titles[0])) : fail(p, titles.length + " <title> tags");
  if (noindex) descs.length === 0 ? ok(p, "no description (noindex page, intended)") : fail(p, "noindex page has a description");
  else descs.length === 1 ? (descs[0].length <= 155 ? ok(p, "description " + descs[0].length + " chars") : fail(p, "description > 155 chars")) : fail(p, descs.length + " meta descriptions");
  canon.length === 1 && canon[0] === url ? ok(p, "canonical self") : fail(p, "canonical " + JSON.stringify(canon) + " expected " + url);
  noindex ? (Object.keys(hl).length === 0 ? ok(p, "no hreflang (noindex page, intended)") : fail(p, "noindex page has hreflang")) : hl.vi === url && hl["x-default"] === url ? ok(p, "hreflang vi + x-default") : fail(p, "hreflang " + JSON.stringify(hl));
  lang === "vi" ? ok(p, 'lang="vi"') : fail(p, "html lang=" + lang);
  h1 === 1 ? ok(p, "one H1") : fail(p, h1 + " H1 tags");
  noAlt.length ? fail(p, noAlt.length + " images without alt") : ok(p, imgs.length + " images, all with alt");
  if (noindex) /noindex/.test(robotsMeta) ? ok(p, "noindex (intended)") : fail(p, "should be noindex");
  else if (blocked) /noindex/.test(robotsMeta) ? ok(p, "noindex in preview build (expected)") : fail(p, "preview build should be noindex");
  else /noindex/.test(robotsMeta) ? fail(p, "noindex on an indexable page") : ok(p, "indexable");
  if (!/og:title/.test(head) || !/og:image/.test(head)) fail(p, "missing Open Graph tags"); else ok(p, "Open Graph tags");
  for (const ld of lds) {
    try {
      const d = JSON.parse(ld);
      const items = d["@graph"] || [d];
      for (const it of items) if (it["@type"] === "FAQPage") {
        const text = decode(bodyNoScript.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ");
        for (const q of it.mainEntity) {
          if (!text.includes(q.name)) fail(p, "FAQ question not visible: " + q.name);
          if (!text.includes(q.acceptedAnswer.text.slice(0, 40))) fail(p, "FAQ answer not visible: " + q.name);
        }
        ok(p, "FAQPage: " + it.mainEntity.length + " Q&As, all visible");
      }
      if (/aggregateRating|reviewCount|ratingValue/.test(ld)) fail(p, "rating data in JSON-LD");
    } catch { fail(p, "JSON-LD does not parse"); }
  }
  if (!lds.length && !noindex) warn(p, "no JSON-LD");
  const plain = bodyNoScript.replace(/<[^>]+>/g, " ");
  if (/clover/i.test(h)) fail(p, "mentions Clover");
  if (/17\/12\/2026|JobPosting|rich-vn-tuyen-dung|ứng tuyển|Ca Đêm/i.test(h)) fail(p, "job listing content still present"); else ok(p, "no job listing content");
  if (/parentOrganization/.test(h) && p === "/") ok(p, "parentOrganization present (kept per SEO-relayed decision)");
  if (/open 24\/7|mở cửa 24\/7/i.test(plain)) fail(p, 'says "open 24/7"');
  if (/0%\s*(processing|phí xử lý)/i.test(plain)) warn(p, '"0% processing" found: confirm its condition is next to it');
  if (/<form[\s>]/.test(bodyNoScript)) fail(p, "has a <form> (live site has none)");
  if (/googletagmanager|gtag\(|fbq\(|google-analytics/.test(h)) warn(p, "tracking script present (should be off unless NEXT_PUBLIC_ENABLE_TRACKING=1)");
}
console.log("\n" + (fails ? fails + " FAIL" : "ALL CHECKS PASSED") + (warns ? ", " + warns + " warning(s)" : ""));
process.exit(fails ? 1 : 0);
