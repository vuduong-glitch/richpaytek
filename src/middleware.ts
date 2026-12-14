import { NextResponse, type NextRequest } from "next/server";

// All redirects live here so every old URL reaches its final target in ONE hop,
// including the version without a trailing slash (skipTrailingSlashRedirect is on).
// See REDIRECTS.md.

const FILES = new Set([
  "activity-company-party.webp", "activity-flowers.webp", "activity-gbp-team-conference.webp", "activity-office-team.webp",
  "activity-salon-visit.webp", "activity-tech-support.webp", "activity-year-end-party-2026.webp", "ceo-quang-tran-rich-pay-tek.webp",
  "favicon-192-150x150.png", "favicon-192.png", "hq-us.webp", "hq-vn-rich-pay-tek.webp", "hq-vn.webp", "logo-rich-pay-tek.webp",
  "og-image.webp", "pos-system-rich-payment-processing.webp", "services-stand-hardware.webp",
  // smaller copies made for this rebuild, also reachable under the old folder
  "hq-vn-480.webp", "pos-system-rich-payment-processing-640.webp", "og-image.jpg",
]);
// Old WordPress size variants of hq-vn.webp -> the full image.
const VARIANTS: Record<string, string> = { "hq-vn-225x300.webp": "hq-vn.webp", "hq-vn-768x1024.webp": "hq-vn.webp" };

const NO_SLASH_OK = /\.[a-z0-9]+$/i; // files (images, xml, txt, fonts, ico) keep no trailing slash

export function middleware(req: NextRequest) {
  const url = req.nextUrl;
  const path = url.pathname;
  const q = url.searchParams;
  // Plain Response so the Location keeps its trailing slash exactly as written.
  const go = (dest: string, status = 301) => new NextResponse(null, { status, headers: { Location: new URL(dest, req.nextUrl.origin).toString() } });
  const norm = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  const gone = () => new NextResponse("Gone", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" } });

  // Old WordPress image URLs (Google Images, social caches and the old JSON-LD point here).
  const up = norm.match(/^\/wp-content\/uploads\/2026\/12\/([^/]+)$/);
  if (up) {
    const f = up[1];
    if (VARIANTS[f]) return go("/images/" + VARIANTS[f]);
    if (FILES.has(f)) return go("/images/" + f);
    return NextResponse.next(); // fonts and unknown files: 404
  }

  // Author archives: 410 Gone (the old pages exposed the WordPress login name and have no replacement).
  if (norm === "/author" || norm.startsWith("/author/")) return gone();

  // WordPress query-string URLs on the homepage.
  if (norm === "" || norm === "/") {
    if (q.get("page_id") === "13") return go("/");
    if (q.get("p") === "66") return go("/rich-pay-tek-tai-vo-oanh-tp-hcm/");
    if (q.get("cat") === "1") return go("/category/uncategorized/");
    if (q.has("author")) return go("/");
    if (q.has("s")) return go("/");
  }

  // Old feeds -> the one RSS feed.
  if (["/comments/feed", "/rich-pay-tek-tai-vo-oanh-tp-hcm/feed", "/category/uncategorized/feed"].includes(norm)) return go("/feed/");
  // Old WordPress sitemaps -> /sitemap.xml
  if (norm === "/wp-sitemap.xml" || /^\/wp-sitemap-[a-z0-9-]+\.xml$/.test(norm)) return go("/sitemap.xml");
  // Old date archive and paged home -> home
  if (/^\/2026\/\d{2}$/.test(norm) || /^\/page\/\d+$/.test(norm)) return go("/");
  // Favicon (live: 302 to the 150px icon)
  if (norm === "/favicon.ico") return go("/images/favicon-192-150x150.png", 307);

  // WordPress system paths: let them 404 directly instead of redirecting to a slash version first.
  if (/^\/(wp-json|wp-admin|wp-login\.php|xmlrpc\.php)/.test(path)) return NextResponse.next();

  // Trailing-slash normalisation in one hop (replaces Next's own 308).
  if (path !== "/" && !path.endsWith("/") && !NO_SLASH_OK.test(path)) {
    return go(path + "/" + url.search);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|images/|fonts/).*)"],
};
