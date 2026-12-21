import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";
import { POST } from "@/lib/post";
import { SEO_ARTICLES_1221, SEO_1221_PUBLISHED } from "@/lib/seo-articles-1221";

export const dynamic = "force-static";

// Only indexable pages.
// Home lastmod = the date of this build (the page was rebuilt: new lang, meta description, JSON-LD).
// Override with BUILD_DATE=YYYY-MM-DD if the deploy date differs from the build date.
// Post lastmod = its publish date on the live site (content copied unchanged).
// Category and author archives are left out on purpose (noindex / 410).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: process.env.BUILD_DATE || new Date().toISOString().slice(0, 10), alternates: { languages: { vi: abs("/"), "x-default": abs("/") } } },
    { url: abs(POST.path), lastModified: POST.datePublished, alternates: { languages: { vi: abs(POST.path), "x-default": abs(POST.path) } } },
    // 3 bài SEO tuần 21/12/2026, đăng ngày SEO_1221_PUBLISHED.
    ...SEO_ARTICLES_1221.map((a) => ({ url: abs(a.path), lastModified: SEO_1221_PUBLISHED, alternates: { languages: { vi: abs(a.path), "x-default": abs(a.path) } } })),
  ];
}
