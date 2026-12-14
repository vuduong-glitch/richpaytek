import SiteHeader from "@/components/landing/SiteHeader";
import SiteFooter from "@/components/landing/SiteFooter";
import LandingEnhancer from "@/components/landing/LandingEnhancer";
import { pageMeta } from "@/lib/seo";
import { POST } from "@/lib/post";

// Kept so the URL still works, but noindex + left out of the sitemap: it is a thin WordPress archive with one post.
export const metadata = pageMeta({ title: "Uncategorized – Rich Pay Tek", path: "/category/uncategorized/", noindex: true, hreflang: false });

export default function CategoryPage() {
  return (
    <>
      <div id="rich-vn-landing" lang="vi" className="is-post">
        <SiteHeader prefix="/" />
        <main id="rich-vn-main" className="post-main">
          <section className="post-article wrap">
            <h1 className="post-title">Uncategorized</h1>
            <ul className="post-list">
              <li>
                <a href={POST.path}>{POST.title}</a>
                <time dateTime={POST.datePublished}>{POST.dateDisplay}</time>
              </li>
            </ul>
          </section>
        </main>
        <SiteFooter prefix="/" />
      </div>
      <LandingEnhancer />
    </>
  );
}
