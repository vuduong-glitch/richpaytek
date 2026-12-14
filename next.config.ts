import type { NextConfig } from "next";

// Same conventions as the richpaymentsolutions.com rebuild: trailing slashes, no x-powered-by.
//
// STATIC_EXPORT=1 (npm run build:static) writes plain HTML into out/ for the Cloudways PHP stack (Apache).
// A static export cannot run src/middleware.ts or send headers: public/.htaccess does the same redirects,
// 410s and cache headers on Apache. Keep both in step (see REDIRECTS.md).
//
// Without STATIC_EXPORT (Node host): redirects and 410s are in src/middleware.ts (one hop).
// skipTrailingSlashRedirect: Next's own slash redirect (308) would run first and create 2-hop chains.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  devIndicators: false,
  poweredByHeader: false,
  images: { unoptimized: true },
  ...(staticExport
    ? { output: "export" as const }
    : {
        async headers() {
          return [
            {
              // HTML pages: browsers revalidate every time; shared caches (CDN) keep a page at most 5 minutes.
              // Next's default for static pages is s-maxage=31536000 (1 year), which can keep old content on a CDN.
              source: "/:path((?!_next/|images/|fonts/).*)",
              headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=300, stale-while-revalidate=60" }],
            },
          ];
        },
      }),
};

export default nextConfig;
