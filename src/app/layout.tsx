import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@/styles/landing.css";
import "@/styles/post.css";
import Tracking from "@/components/tracking";
import ConsentBanner from "@/components/consent-banner";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  icons: {
    icon: [
      { url: "/images/favicon-192-150x150.png", sizes: "32x32" },
      { url: "/images/favicon-192.png", sizes: "192x192" },
    ],
    apple: "/images/favicon-192.png",
  },
  // Google Search Console ownership. Also verified by public/google3af998beafe66a6c.html: keep both.
  verification: { google: "YTPvoug44nAfjX_kvTbwYCOF6X8UwKdf0TouHs64ghA" },
  other: { "msapplication-TileImage": "/images/favicon-192.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

// The whole site is Vietnamese, so lang="vi" (the live WordPress site wrongly says en-US).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preload" href="/fonts/FZ-Poppins-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/FZ-Poppins-700-800.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Tracking />
        <ConsentBanner />
      </body>
    </html>
  );
}
