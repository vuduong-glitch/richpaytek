"use client";
import { useEffect } from "react";

// Port of the live inline script (menu, smooth scroll, product tabs). Job filter and job dialog removed with the job listing. Text copied verbatim.
const PRODUCTS: Record<string, { title: string; kicker: string; desc: string; list: string[]; img: string; caption: string }> = {
  pos: { title: "Một hệ thống.<br>Cả salon trong tầm tay.", kicker: "QUẢN LÝ TẬP TRUNG", desc: "Kết nối thanh toán và quản lý hoạt động salon trên RICH POS, để chủ tiệm có thêm thời gian tập trung vào khách hàng.", list: ["Quản lý khách hàng và nhân viên", "Tính lương và tùy chọn tiền tip linh hoạt", "Thiết lập chương trình ưu đãi", "Truy cập mọi lúc, mọi nơi"], img: "/images/pos-system-rich-payment-processing.webp", caption: "RICH POS / ALL-IN-ONE" },
  booking: { title: "Từ đặt lịch.<br>Đến chào đón khách hàng.", kicker: "BOOKING & CHECK-IN", desc: "Kết nối đặt lịch trực tuyến và check-in để việc tiếp nhận khách tại salon diễn ra thuận tiện hơn.", list: ["Đặt lịch trực tuyến cho khách hàng", "Check-in tại salon", "Kết nối cùng hệ sinh thái RICH", "Giúp quầy lễ tân vận hành thuận tiện"], img: "/images/pos-system-rich-payment-processing.webp", caption: "RICH / BOOKING & CHECK-IN" },
  hardware: { title: "Thiết bị phù hợp.<br>Thanh toán thuận tiện.", kicker: "PHẦN CỨNG & THIẾT BỊ", desc: "Kết hợp thiết bị thanh toán thẻ và phần cứng POS theo nhu cầu vận hành của từng doanh nghiệp.", list: ["Thiết bị thanh toán thẻ", "Phần cứng cho hệ thống POS", "Tư vấn lựa chọn theo mô hình kinh doanh", "Hỗ trợ kỹ thuật 24/7"], img: "/images/services-stand-hardware.webp", caption: "RICH / PAYMENT HARDWARE" },
};

export default function LandingEnhancer() {
  useEffect(() => {
    const root = document.getElementById("rich-vn-landing");
    if (!root || root.dataset.initialized) return;
    root.dataset.initialized = "true";
    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T | null;
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll(s)) as T[];

    const menu = $(".menu");
    const closeMenu = () => {
      root.classList.remove("menu-open");
      menu?.setAttribute("aria-expanded", "false");
    };
    menu?.addEventListener("click", () => {
      const o = root.classList.toggle("menu-open");
      menu.setAttribute("aria-expanded", String(o));
    });
    // Vinnie QC minor 5: close the mobile menu on Esc and on a tap/click outside the menu panel and the button.
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && root.classList.contains("menu-open")) {
        closeMenu();
        (menu as HTMLElement | null)?.focus?.();
      }
    });
    document.addEventListener("click", (e) => {
      if (!root.classList.contains("menu-open")) return;
      const t = e.target as Node | null;
      if (!t) return;
      if (menu?.contains(t)) return;
      const panel = root.querySelector(".mobile-sheet .panel");
      if (panel?.contains(t)) return;
      closeMenu();
    });
    $$<HTMLAnchorElement>('a[href*="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const href = a.getAttribute("href") || "";
        const [path, id] = href.split("#");
        if (path && path !== window.location.pathname) return;
        const t = id && document.getElementById(id);
        if (!t) return;
        e.preventDefault();
        closeMenu();
        t.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", "#" + id);
      });
    });

    const tabs = $$<HTMLButtonElement>("[data-product]");
    const sel = (b: HTMLButtonElement) => {
      const p = PRODUCTS[b.dataset.product || ""];
      if (!p) return;
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t === b)));
      const title = $("#rich-vn-product-title"), kicker = $("#rich-vn-product-kicker"), desc = $("#rich-vn-product-desc"), list = $("#rich-vn-product-list"), img = $<HTMLImageElement>("#rich-vn-product-img"), cap = $("#rich-vn-product-caption");
      if (title) title.innerHTML = p.title;
      if (kicker) kicker.textContent = p.kicker;
      if (desc) desc.textContent = p.desc;
      if (list) list.innerHTML = p.list.map((x) => "<li>" + x + "</li>").join("");
      if (img) { img.src = p.img; img.alt = p.caption; }
      if (cap) cap.textContent = p.caption;
    };
    tabs.forEach((b) => b.addEventListener("click", () => sel(b)));

  }, []);
  return null;
}
