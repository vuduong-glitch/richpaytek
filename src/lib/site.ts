// Every canonical, hreflang, sitemap, robots, Open Graph and JSON-LD URL builds from SITE_URL.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://richpaytek.com").replace(/\/+$/, "");

// Default is noindex + robots Disallow, so a staging or review host is never indexed.
// Set NEXT_PUBLIC_ALLOW_INDEX=1 only on the real production build (npm run build:production).
export const ALLOW_INDEX = process.env.NEXT_PUBLIC_ALLOW_INDEX === "1";

export const SITE_NAME = "Rich Pay Tek";
export const LOCALE = "vi";

// Copied exactly from the live site.
export const EMAIL_HR = "hr@richpaytek.com";
export const PHONE_DISPLAY = "0773 477 424";
export const PHONE_TEL = "+84773477424";
export const ADDRESS_VN = "24/5 Võ Oanh, Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh";
export const ADDRESS_US = "2425 N Central Expy #101, Richardson, TX 75080";

export const OG_IMAGE = { path: "/images/og-image.jpg", width: 1200, height: 630, alt: "RICH Pay Tek" } as const;

export function abs(path: string): string {
  const withSlash = path.endsWith("/") || /\.[a-z0-9]+$/i.test(path) ? path : path + "/";
  return new URL(withSlash, SITE_URL + "/").toString();
}
