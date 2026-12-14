import { TRACKING, trackingOn } from "@/lib/tracking";

// Consent Mode v2 defaults (all denied) + restore of a saved "Đồng ý". Plain <script> so the defaults are in the HTML
// before anything else runs.
//
// SEO QC Vòng 2, R2-1: gtm.js is NOT loaded on page load. It is injected only after the visitor clicks "Đồng ý",
// or on page load when "Đồng ý" was stored on an earlier visit (the inline loader below checks localStorage).
// R2-2: there is no GTM <noscript> iframe, because a visitor without JavaScript cannot give consent.
// Renders nothing unless tracking is enabled AND a GTM ID is set. Off by default.
export default function Tracking() {
  if (!trackingOn()) return null;
  const id = TRACKING.gtmId;
  const consent =
    "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
    "gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});" +
    "gtag('set','ads_data_redaction',true);" +
    "window.rptLoadGtm=function(){if(window.rptGtmLoaded)return;window.rptGtmLoaded=true;window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=" +
    id +
    "';document.head.appendChild(j);};" +
    "try{var c=JSON.parse(localStorage.getItem('rpt_consent_v1')||'null');if(c&&c.analytics===true){gtag('consent','update',{analytics_storage:'granted'});window.rptLoadGtm();}}catch(e){}";
  return <script id="consent-default" dangerouslySetInnerHTML={{ __html: consent }} />;
}
