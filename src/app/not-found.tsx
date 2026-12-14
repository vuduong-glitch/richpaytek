import SiteHeader from "@/components/landing/SiteHeader";
import SiteFooter from "@/components/landing/SiteFooter";
import LandingEnhancer from "@/components/landing/LandingEnhancer";

// No robots here: Next already adds <meta name="robots" content="noindex"> to every 404 page.
// Title and text are the live WordPress 404 page, word for word (live title "Page not found – Rich Pay Tek",
// h1 "Page not found", line "The page you are looking for doesn't exist, or it has been moved. Please try searching
// using the form below."). The live search form is not copied: search URLs redirect to the homepage here.
// The homepage link "Trang chủ RICH PAY TEK" reuses the link text already used in the post.
export const metadata = { title: { absolute: "Page not found – Rich Pay Tek" } };

export default function NotFound() {
  return (
    <div id="rich-vn-landing" lang="vi" className="is-post">
      <SiteHeader prefix="/" />
      <main id="rich-vn-main" className="post-main">
        <section className="post-article wrap not-found">
          <h1 className="post-title">Page not found</h1>
          <div className="post-content">
            <p>The page you are looking for doesn&apos;t exist, or it has been moved. Please try searching using the form below.</p>
            <p><a href="/">Trang chủ RICH PAY TEK</a></p>
          </div>
        </section>
      </main>
      <SiteFooter prefix="/" />
      <LandingEnhancer />
    </div>
  );
}
