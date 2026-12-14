"use client";
import { useEffect, useState } from "react";
import { CONSENT_KEY, trackingOn } from "@/lib/tracking";

// Vietnamese consent banner (per SEO-relayed decision 14/12 9:37). Shown only when tracking is on.
// The wording is NEW text, not from the live site: Vinh should approve it before tracking is switched on.
// Choice is stored in localStorage. "Đồng ý" -> analytics_storage granted. "Từ chối" -> stays denied.
// Ad consent stays denied either way (no ads planned on this site).

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    rptLoadGtm?: () => void;
  }
}

function update(granted: boolean) {
  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag || ((...args: unknown[]) => { window.dataLayer!.push(args); });
  gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
  window.dataLayer.push({ event: "consent_choice", consent_analytics: granted ? "granted" : "denied" });
}

export default function ConsentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!trackingOn()) return;
    try {
      if (!localStorage.getItem(CONSENT_KEY)) setShow(true);
    } catch {
      setShow(true);
    }
  }, []);
  if (!trackingOn() || !show) return null;
  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: granted, at: new Date().toISOString() }));
    } catch {}
    update(granted);
    // SEO QC Vòng 2, R2-1: GTM is loaded only after "Đồng ý".
    if (granted) window.rptLoadGtm?.();
    setShow(false);
  };
  return (
    <div className="consent-banner" role="dialog" aria-live="polite" aria-label="Lựa chọn cookie">
      <p>
        Website có thể dùng cookie phân tích để hiểu cách khách truy cập sử dụng trang. Bạn có thể đồng ý hoặc từ chối.{" "}
        <a href="https://richpaymentsolutions.com/privacy/" target="_blank" rel="noopener">Chính sách</a>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-decline" onClick={() => choose(false)}>Từ chối</button>
        <button type="button" className="consent-accept" onClick={() => choose(true)}>Đồng ý</button>
      </div>
    </div>
  );
}
