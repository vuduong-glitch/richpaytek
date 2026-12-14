import SiteHeader from "@/components/landing/SiteHeader";
import SiteFooter from "@/components/landing/SiteFooter";
import LandingEnhancer from "@/components/landing/LandingEnhancer";

// No robots here: Next already adds <meta name="robots" content="noindex"> to every 404 page.
// Vietnamese 404 (QC report 14 Dec 2026, item 6b): the old English WordPress text pointed to a search form that does not exist here.
export const metadata = { title: { absolute: "Không tìm thấy trang – Rich Pay Tek" } };

export default function NotFound() {
  return (
    <div id="rich-vn-landing" lang="vi" className="is-post">
      <SiteHeader prefix="/" />
      <main id="rich-vn-main" className="post-main">
        <section className="post-article wrap not-found">
          <h1 className="post-title">Không tìm thấy trang</h1>
          <div className="post-content">
            <p>Trang bạn tìm không tồn tại hoặc đã được chuyển sang địa chỉ khác.</p>
            <p><a href="/">Về trang chủ RICH PAY TEK</a></p>
          </div>
        </section>
      </main>
      <SiteFooter prefix="/" />
      <LandingEnhancer />
    </div>
  );
}
