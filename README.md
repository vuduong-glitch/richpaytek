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

## Deploy to Cloudways (nginx + PHP)

The Cloudways app (phpstack-1108496-6835676.cloudwaysapps.com, server 3.135.31.36) answers with nginx and does
NOT read .htaccess (QC report 14 Dec 2026). So the static export ships with a PHP front controller:

- `static-host/index.php` does what src/middleware.ts does: every redirect and 410 in REDIRECTS.md, https
  slash redirects, /feed/ (from feed.xml) and the branded 404 (404.html with status 404).
- `scripts/build-static.mjs` moves every page into `out/_pages/<route>/`. nginx then finds no folder for a page
  URL and hands it to index.php, so it never makes its own http:// slash redirect.
- It relies on the usual Cloudways nginx fallback (`try_files $uri $uri/ /index.php?$args`). Not tested on the
  server yet: no PHP on this machine. Check right after the first upload (step 4).
- `.htaccess` is only a front-controller rule in case the app ever runs Apache.

Steps:
1. `npm run build:static` (preview, noindex). For the live domain: `npm run build:static -- --production`.
2. FileZilla, `public_html/`: delete the old `index.html`, `index.txt`, `404/`, `category/`,
   `rich-pay-tek-tai-vo-oanh-tp-hcm/` (or the old page folders would still win over index.php).
3. Upload everything INSIDE `out/`, including the hidden `.htaccess` (Server > Force showing hidden files).
4. Check: / (200), /khong-co/ (branded 404), /feed/ (RSS), /rich-pay-tek-tai-vo-oanh-tp-hcm (301 to https …/),
   /author/x/ (410), /?p=66 (301), /wp-sitemap.xml (301).

Cloudways panel (not code): the "One moment, please..." bot check (QC item 5) is Cloudways Bot Protection;
allow-list crawlers or switch it off for this app.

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
