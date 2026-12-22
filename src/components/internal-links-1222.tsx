import "@/styles/internal-links-1222.css";

// Liên kết nội bộ tới 3 bài SEO website tuần 21/12/2026 (internal-links-1222).
// Trang chủ: tiêu đề thẻ KHÔNG dùng chữ "fintech" (theo chốt của anh Vinh), dùng cách diễn đạt tiếng Việt khác.
// Trang Võ Oanh và khối "Bài viết liên quan": dùng H1 đang chạy trên live, không đổi.

const A1 = "/hanh-trinh-khach-hang-san-pham-cong-ty-fintech-tp-hcm/";
const A2 = "/van-hanh-doanh-nghiep-dich-vu-cong-ty-cong-nghe-tai-chinh-viet-nam/";
const A3 = "/thanh-toan-va-thuong-hieu-cong-ty-fintech-my-tai-tp-hcm/";

const H1: Record<string, string> = {
  [A1]: "Công Ty Fintech TP.HCM: Hành Trình Khách Hàng Qua Hệ Sinh Thái Sản Phẩm Của RICH PAY TEK",
  [A2]: "Công Ty Công Nghệ Tài Chính Tại Việt Nam: POS Tích Hợp Và Hỗ Trợ 24/7 Trong Vận Hành Doanh Nghiệp Dịch Vụ",
  [A3]: "Công Ty Fintech Mỹ Tại TP.HCM: Kết Nối Công Ty Mẹ Tại Texas Với Đội Ngũ Tại Võ Oanh Để Xây Dựng Giải Pháp Thanh Toán Và Thương Hiệu",
};

const HOME_CARDS = [
  {
    href: A1,
    title: "Hành Trình Khách Hàng Qua Hệ Sinh Thái Sản Phẩm Của RICH PAY TEK",
    desc: "Đi theo hành trình của một vị khách: đặt lịch, đến tiệm và check-in, thanh toán, rồi quay lại, để thấy các sản phẩm RICH kết nối với nhau như thế nào.",
  },
  {
    href: A2,
    title: "POS Tích Hợp Và Hỗ Trợ 24/7 Trong Vận Hành Doanh Nghiệp Dịch Vụ",
    desc: "Vai trò của POS tích hợp thanh toán và hỗ trợ kỹ thuật 24/7 trong vận hành doanh nghiệp dịch vụ tại Mỹ.",
  },
  {
    href: A3,
    title: "Kết Nối Công Ty Mẹ Tại Texas Với Đội Ngũ Tại Võ Oanh: Giải Pháp Thanh Toán Và Thương Hiệu",
    desc: "Mối liên kết giữa công ty mẹ RICH Payment Solutions tại Richardson, Texas và đội ngũ tại văn phòng Võ Oanh, qua giải pháp thanh toán và thương hiệu.",
  },
];

const VO_OANH_DESC: Record<string, string> = {
  [A1]: "Đi theo hành trình của một vị khách: đặt lịch, đến tiệm và check-in, thanh toán, rồi quay lại.",
  [A2]: "Vai trò của POS tích hợp thanh toán và hỗ trợ kỹ thuật 24/7 trong vận hành doanh nghiệp dịch vụ.",
  [A3]: "Mối liên kết giữa công ty mẹ RICH Payment Solutions tại Texas và đội ngũ tại văn phòng Võ Oanh.",
};

/** Trang chủ richpaytek.com: đặt giữa khối "Con người" và khối "Kết nối với RICH". */
export function HomeArticles1222() {
  return (
    <section id="rich-vn-bai-viet" className="il1222-home" aria-labelledby="il1222-home-title">
      <div className="wrap section">
        <div className="section-head">
          <div>
            <div className="chip">BÀI VIẾT NỔI BẬT</div>
            <h2 id="il1222-home-title">
              Hiểu thêm về RICH.
              <br />
              <em>Qua từng bài viết.</em>
            </h2>
          </div>
          <p>
            Những bài viết về sản phẩm, vận hành{" "}
            <br />
            và giải pháp thanh toán của RICH PAY TEK.
          </p>
        </div>
        <div className="il1222-grid">
          {HOME_CARDS.map((c, i) => (
            <a className="il1222-card" href={c.href} key={c.href}>
              <span className="il1222-num">0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <span className="il1222-more">
                Đọc bài viết <b aria-hidden="true">↗</b>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Trang Võ Oanh: đặt ngay sau nội dung bài, trước khi đóng </article>. */
export function VoOanhArticles1222() {
  return (
    <nav className="il1222-related" aria-labelledby="il1222-vo-title">
      <h2 id="il1222-vo-title">Bài viết nổi bật</h2>
      <ul>
        {[A1, A2, A3].map((href) => (
          <li key={href}>
            <a href={href}>{H1[href]}</a>
            <span>{VO_OANH_DESC[href]}</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Cuối mỗi bài 21/12: liên kết tới 2 bài còn lại. current = đường dẫn của bài đang xem. */
export function RelatedArticles1222({ current }: { current: string }) {
  const others = [A1, A2, A3].filter((href) => href !== current);
  return (
    <nav className="il1222-related" aria-labelledby="il1222-related-title">
      <h2 id="il1222-related-title">Bài viết liên quan</h2>
      <ul>
        {others.map((href) => (
          <li key={href}>
            <a href={href}>{H1[href]}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
