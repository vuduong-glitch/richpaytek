# richpaytek.com on Next.js

A rebuild of the WordPress site https://richpaytek.com/ (WordPress 7.2 + Elementor 4.4.2 + Twenty Twenty-Five, crawled 14 Dec 2026).
Same stack and conventions as the richpaymentsolutions.com rebuild: Next.js 15 App Router, React 19, TypeScript, trailing slashes.

## Run it

    npm install
    npm run dev                      # http://localhost:3100
    npm run build && npm start       # preview build: robots.txt Disallow: / and noindex on every page
    npm run build:production         # real build: NEXT_PUBLIC_ALLOW_INDEX=1 (only for the live domain)
    npm run build:static             # Cloudways PHP stack: plain HTML in out/ + out/.htaccess (noindex preview)
    npm run build:static -- --production   # same, indexable, for richpaytek.com
    npm run check:seo -- http://localhost:3100
    npm run check:urls -- http://localhost:3100

## Deploy to Cloudways (PHP stack, Apache)

The Cloudways app (phpstack-1108496-6835676.cloudwaysapps.com, server 3.135.31.36) runs Apache/PHP, not Node,
so it gets the static export:

1. `npm run build:static` (preview, noindex). For the live domain: `npm run build:static -- --production`.
2. SFTP (FileZilla) to the app's `public_html/`. Back up or remove the Cloudways placeholder `index.php` there.
3. Upload everything INSIDE `out/`, including the hidden `.htaccess` (FileZilla: Server > Force showing hidden files).
4. Open the Cloudways URL and check /, /rich-pay-tek-tai-vo-oanh-tp-hcm/, /feed/, /sitemap.xml and a few redirects from REDIRECTS.md.

In the static export src/middleware.ts does not run: static-host/.htaccess holds the same redirects, 410s and cache
headers. Change both together. scripts/build-static.mjs also renames the exported RSS file to out/feed.xml
(served at /feed/ by .htaccess).

## Environment

| Variable | Default | Meaning |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | https://richpaytek.com | Base for canonical, hreflang, sitemap, OG, JSON-LD |
| NEXT_PUBLIC_ALLOW_INDEX | unset | Set to 1 only on the production build |
| NEXT_PUBLIC_ENABLE_TRACKING | unset | Tracking is off unless this is 1 |
| NEXT_PUBLIC_GTM_ID | empty | GTM container for richpaytek.com (separate container; not G-DPHKXVYJF0). Tracking loads only if this AND NEXT_PUBLIC_ENABLE_TRACKING=1 are set |
| BUILD_DATE | build date | Optional YYYY-MM-DD used as the homepage lastmod in sitemap.xml |

## Where things are

- src/components/landing/*.tsx: the homepage, generated from the live Elementor HTML widget by ../tools/html2jsx.py. Copy is word for word.
- src/components/landing/LandingEnhancer.tsx: the live inline script (menu, tabs) ported to React.
- src/components/consent-banner.tsx: Vietnamese consent banner, rendered only when tracking is on.
- src/styles/landing.css: the live CSS, unchanged except font paths.
- src/components/PostBody.tsx: the only blog post, word for word.
- src/lib/schema.ts: Organization/LocalBusiness JSON-LD, facts copied from the live JSON-LD.
- src/lib/post.ts: post metadata and the FAQ (same text as the live FAQPage JSON-LD).
- REDIRECTS.md: the 301 map.

## Forms and email

The live site has no forms. The only actions are mailto links to hr@richpaytek.com and tel:+84773477424. They are kept as links.
The live recruitment section (menu item "Tuyển dụng", hero button "Gia nhập đội ngũ", section 05 and the
"Nhân Viên Kinh Doanh Ca Đêm" job popup) is left out of this rebuild on purpose (decided 14 Dec 2026). They open the visitor's own
mail or phone app and send nothing by themselves. Live endpoints: none (no form handler, no admin-ajax form posts).

## Tracking, consent, Search Console
- GA4 loads only through GTM, the single loader. There is no separate GA4 tag, so visits are not counted twice.
- Use a separate GTM container and GA4 stream for richpaytek.com. Do not reuse G-DPHKXVYJF0.
- When tracking is on, the page outputs: Consent Mode v2 defaults (ad_storage, ad_user_data, ad_personalization,
  analytics_storage = denied) and a Vietnamese consent banner
  ("Đồng ý" / "Từ chối"). The choice is saved in localStorage (key rpt_consent_v1).
- GTM (gtm.js) loads only after the visitor clicks "Đồng ý", or on page load when "Đồng ý" was saved on an earlier
  visit (SEO QC Vòng 2, R2-1). There is no GTM noscript iframe (R2-2).
- Default: everything off. Nothing loads and no banner shows unless NEXT_PUBLIC_ENABLE_TRACKING=1 and NEXT_PUBLIC_GTM_ID are set.
- The banner text is new wording and needs Vinh's approval before tracking is switched on.
- Search Console: verify with a Domain property using a DNS TXT record in Cloudflare. Vinh or Vũ adds that record; no code change is needed.
