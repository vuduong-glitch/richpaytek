import type { MetadataRoute } from "next";
import { ALLOW_INDEX, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Not production: block everything. Production: allow all and point at the sitemap.
// Note: the live robots.txt also carries Cloudflare-managed AI-crawler rules; those are added by Cloudflare at the edge, not by WordPress.
export default function robots(): MetadataRoute.Robots {
  if (!ALLOW_INDEX) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: SITE_URL + "/sitemap.xml", host: SITE_URL };
}
