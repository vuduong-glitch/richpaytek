// Tracking IDs. The live WordPress site (checked 14 Dec 2026) loads NO GTM, GA4, Meta Pixel or other analytics,
// so the ID below is empty.
//
// Per SEO-relayed decision 14/12 9:37 (not yet confirmed by Vinh directly): GA4 is loaded ONLY through GTM,
// the single loader, so visits are never counted twice. Use a SEPARATE GTM container (and GA4 stream) for
// richpaytek.com. Do NOT reuse G-DPHKXVYJF0 or another site's container.
//
// Tracking stays OFF unless BOTH are set at build time:
//   NEXT_PUBLIC_ENABLE_TRACKING=1
//   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX   (the new richpaytek.com container)
// Local and staging builds leave them unset, so nothing loads and no consent banner is shown.
export const TRACKING = {
  enabled: process.env.NEXT_PUBLIC_ENABLE_TRACKING === "1",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
} as const;

export const trackingOn = () => TRACKING.enabled && Boolean(TRACKING.gtmId);

// Where the visitor's consent choice is stored in the browser.
export const CONSENT_KEY = "rpt_consent_v1";
