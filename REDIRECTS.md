# Redirect map (old WordPress URLs on richpaytek.com), updated 14 Dec 2026 after SEO QC

All redirects and 410s are handled in src/middleware.ts, so every old URL reaches its final target in ONE hop,
including the version without a trailing slash. next.config.ts sets skipTrailingSlashRedirect: true so Next's own
308 slash redirect does not run first.

| Old URL | New behaviour |
|---|---|
| / | 200, same page |
| /rich-pay-tek-tai-vo-oanh-tp-hcm/ | 200, same post |
| /category/uncategorized/ | 200, noindex, not in sitemap |
| /author/*, /author/*/feed/ (with or without slash) | 410 Gone |
| /?author=N | 301 to / |
| /?page_id=13 | 301 to / |
| /?p=66 | 301 to /rich-pay-tek-tai-vo-oanh-tp-hcm/ |
| /?cat=1 | 301 to /category/uncategorized/ |
| /?s=... | 301 to / |
| /feed/ | 200, RSS kept |
| /comments/feed/, /<post>/feed/, /category/uncategorized/feed/ (with or without slash) | 301 to /feed/ |
| /wp-sitemap.xml, /wp-sitemap-*.xml | 301 to /sitemap.xml |
| /2026/<month>/, /page/<n>/ (with or without slash) | 301 to / |
| /wp-content/uploads/2026/12/<file> for every image copied into the rebuild | 301 to /images/<file> |
| /wp-content/uploads/2026/12/hq-vn-225x300.webp, hq-vn-768x1024.webp | 301 to /images/hq-vn.webp |
| /wp-content/uploads/2026/12/FZ-Poppins-*.woff2 (old fonts) | 404 |
| /favicon.ico | 307 to /images/favicon-192-150x150.png |
| Page URL without trailing slash | 301 to the slash version (query string kept) |
| /wp-json/..., /wp-admin/..., /wp-login.php, /xmlrpc.php | 404 |

Static export on Cloudways (npm run build:static): the same rules are in static-host/index.php (nginx does not read .htaccess).
Keep src/middleware.ts and static-host/index.php in step. /favicon.ico is also shipped as a real file there.

Must be set at the host or Cloudflare (not in the app): www -> apex (live already does this, 301), http -> https.
Middleware needs a host that runs Next.js middleware. With a pure static export, move these rules to Cloudflare Redirect Rules.

## Cache and purge after deploy
HTML pages now send: Cache-Control: public, max-age=0, s-maxage=300, stale-while-revalidate=60
(Next's default was s-maxage=31536000, one year.) Hashed files under /_next/static/ keep their long cache.
After every deploy: purge the CDN cache (Cloudflare: Caching > Configuration > Purge Everything, or purge the HTML URLs).
If Cloudflare has a "Cache Everything" rule, set its Edge TTL to "Respect origin" or a few minutes.
