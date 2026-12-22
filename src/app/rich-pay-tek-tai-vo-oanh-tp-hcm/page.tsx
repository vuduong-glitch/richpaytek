import SiteHeader from "@/components/landing/SiteHeader";
import SiteFooter from "@/components/landing/SiteFooter";
import LandingEnhancer from "@/components/landing/LandingEnhancer";
import PostBody from "@/components/PostBody";
import JsonLd from "@/components/json-ld";
import { pageMeta } from "@/lib/seo";
import { POST } from "@/lib/post";
import { SITE_URL, abs } from "@/lib/site";
import { VoOanhArticles1222 } from "@/components/internal-links-1222";

export const metadata = pageMeta({ title: POST.seoTitle, description: POST.description, path: POST.path, type: "article", publishedTime: POST.datePublished });

export default function PostPage() {
  const url = abs(POST.path);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": url + "#article",
        headline: POST.title,
        description: POST.description,
        datePublished: POST.datePublished,
        image: abs(POST.image.src),
        inLanguage: "vi",
        mainEntityOfPage: url,
        author: { "@id": SITE_URL + "/#org" },
        publisher: { "@id": SITE_URL + "/#org" },
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: POST.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Rich Pay Tek", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: POST.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <JsonLd data={ld} />
      <div id="rich-vn-landing" lang="vi" className="is-post">
        <SiteHeader prefix="/" />
        <main id="rich-vn-main" className="post-main">
          <article className="post-article wrap">
            <h1 className="post-title">{POST.title}</h1>
            <p className="post-meta"><time dateTime={POST.datePublished}>{POST.dateDisplay}</time></p>
            <img className="post-hero" src={POST.image.src} srcSet="/images/hq-vn-480.webp 480w, /images/hq-vn.webp 780w" sizes="(max-width: 800px) 92vw, 720px" width={POST.image.width} height={POST.image.height} alt={POST.image.alt} fetchPriority="high" decoding="async" />
            <div className="post-content">
              <PostBody />
              <VoOanhArticles1222 />
            </div>
          </article>
        </main>
        <SiteFooter prefix="/" />
      </div>
      <LandingEnhancer />
    </>
  );
}
