import { OG_IMAGE, SITE_URL, abs } from "./site";

// Organization + LocalBusiness: every fact copied from the live homepage JSON-LD (richpaytek.com, 14 Dec 2026).
// Changes vs live: image uses the same file as Open Graph (og-image.jpg, 1200x630); sameAs added (see below).
// parentOrganization is KEPT (per SEO-relayed decision 14/12 9:37, not yet confirmed by Vinh directly). Opening hours unchanged (Mon-Fri 07:00-23:30, as on the site).
export const ORG = {
  "@type": ["Organization", "LocalBusiness"],
  "@id": SITE_URL + "/#org",
  name: "Rich Pay Tek",
  legalName: "CÔNG TY TNHH RICH PAY TEK",
  alternateName: ["RICH PAY TEK", "RICH Pay Tek"],
  url: SITE_URL + "/",
  logo: abs("/images/logo-rich-pay-tek.webp"),
  email: "hr@richpaytek.com",
  telephone: "+84-773-477-424",
  image: abs(OG_IMAGE.path),
  address: {
    "@type": "PostalAddress",
    streetAddress: "24/5 Võ Oanh",
    addressLocality: "Phường Thạnh Mỹ Tây",
    addressRegion: "TP. Hồ Chí Minh",
    addressCountry: "VN",
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Rich%20Pay%20Tek%2C%2024/5%20V%C3%B5%20Oanh%2C%20Ph%C6%B0%E1%BB%9Dng%20Th%E1%BA%A1nh%20M%E1%BB%B9%20T%C3%A2y%2C%20TP.%20H%E1%BB%93%20Ch%C3%AD%20Minh",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "07:00",
    closes: "23:30",
  },
  // Per SEO-relayed decision 14/12 9:37: the 4 social links shown on the site, exactly as linked in the footer.
  // To revert: delete this sameAs block.
  sameAs: [
    "https://www.facebook.com/RICHPaymentSolutions",
    "https://www.instagram.com/rich.paymentsolutions/",
    "https://www.linkedin.com/company/rich-payment-solutions",
    "https://www.tiktok.com/@richpaymentsolutions.us",
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "RICH Payment Solutions",
    url: "https://richpaymentsolutions.com/",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2425 N Central Expy #101",
      addressLocality: "Richardson",
      addressRegion: "TX",
      postalCode: "75080",
      addressCountry: "US",
    },
  },
};

export const WEBSITE = {
  "@type": "WebSite",
  "@id": SITE_URL + "/#website",
  url: SITE_URL + "/",
  name: "Rich Pay Tek",
  inLanguage: "vi",
  publisher: { "@id": SITE_URL + "/#org" },
};
