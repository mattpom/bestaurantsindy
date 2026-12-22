import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | BestaurantsIndy",
  description: "How BestaurantsIndy identifies affiliate links, hosted meals, gifts, and paid placements.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosure() {
  return <main><SiteHeader/><article className="policy contentPage"><p className="eyebrow">TRANSPARENCY</p><h1>Affiliate Disclosure</h1><p>BestaurantsIndy is owned and operated by MATTPOM Digital Ventures LLC and written by Sean Matthews in Indianapolis, Indiana. If a reader ever makes a purchase through a clearly identified affiliate link on this site, BestaurantsIndy may earn a commission at no additional cost to the reader.</p><h2>Editorial independence</h2><p>Compensation does not secretly purchase a positive review, ranking, or verdict. Recommendations reflect Sean&apos;s stated opinion and the evidence presented in the article.</p><h2>Hosted meals and gifts</h2><p>Complimentary meals, invitations, gifts, paid placements, and sponsorships are labeled plainly when they apply.</p><h2>Current status</h2><p>As of December 21, 2026, BestaurantsIndy itself carries no affiliate links and no paid booking links. Links to restaurants, Yelp, and OpenTable are plain editorial links — we earn nothing when you click or book through them. The one affiliate route connected to this site is our sister food site, Don&apos;t Be Hangry, whose shopping pages contain disclosed affiliate links and are labeled there and where they are linked from here. If affiliate links are ever added to BestaurantsIndy, they will be identified at the link, and a disclosure will appear near the monetized content.</p></article><SiteFooter/></main>;
}
