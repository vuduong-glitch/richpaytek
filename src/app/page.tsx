import SiteHeader from "@/components/landing/SiteHeader";
import LandingMain from "@/components/landing/LandingMain";
import SiteFooter from "@/components/landing/SiteFooter";
import LandingEnhancer from "@/components/landing/LandingEnhancer";
import JsonLd from "@/components/json-ld";
import { pageMeta } from "@/lib/seo";
import { ORG, WEBSITE } from "@/lib/schema";
import { HomeArticles1222 } from "@/components/internal-links-1222";

// Title is the live title. The description is new (the live page has none): text per SEO-relayed approval 14/12 9:53.
export const metadata = pageMeta({
  title: "Rich Pay Tek – Rich Payment Solutions",
  description: "RICH PAY TEK tại Võ Oanh, TP. Hồ Chí Minh: giải pháp thanh toán, phần mềm, marketing và in ấn cho doanh nghiệp tại Mỹ, trọng tâm ngành nail.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": [ORG, WEBSITE] }} />
      <div id="rich-vn-landing" lang="vi" className="is-home">
        <SiteHeader prefix="" />
        <LandingMain />
        <HomeArticles1222 />
        <SiteFooter prefix="" />
      </div>
      <LandingEnhancer />
    </>
  );
}
