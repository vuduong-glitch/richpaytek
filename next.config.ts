import type { NextConfig } from "next";

// Same conventions as the richpaymentsolutions.com rebuild: trailing slashes, no x-powered-by.
// Redirects and 410s for old WordPress URLs are in src/middleware.ts (one hop, see REDIRECTS.md).
// skipTrailingSlashRedirect: Next's own slash redirect (308) would run first and create 2-hop chains.
const nextConfig: NextConfig = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  devIndicators: false,
  poweredByHeader: false,
  images: { unoptimized: true },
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
};

export default nextConfig;
