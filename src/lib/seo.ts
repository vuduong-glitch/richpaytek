import type { Metadata } from "next";
import { ALLOW_INDEX, OG_IMAGE, SITE_NAME, abs } from "./site";

type Opts = { title: string; description?: string; path: string; type?: "website" | "article"; noindex?: boolean; publishedTime?: string; hreflang?: boolean };

// Absolute titles (no template), one canonical, hreflang vi + x-default (the site has only a Vietnamese version).
export function pageMeta(o: Opts): Metadata {
  const url = abs(o.path);
  const index = ALLOW_INDEX && !o.noindex;
  return {
    title: { absolute: o.title },
    description: o.description,
    alternates: o.hreflang === false ? { canonical: url } : { canonical: url, languages: { vi: url, "x-default": url } },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: o.type || "website",
      url,
      siteName: SITE_NAME,
      locale: "vi_VN",
      title: o.title,
      description: o.description,
      images: [{ url: abs(OG_IMAGE.path), width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }],
      ...(o.publishedTime ? { publishedTime: o.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [abs(OG_IMAGE.path)] },
  };
}
