import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../../components/SiteChrome";

const path = "/walk-in-cooler/thanksgiving-dinner-indianapolis-2026";
const title = "Best Places for Thanksgiving Dinner in Indianapolis, 2026";
const description = "Skip the cooking: compare Indianapolis Thanksgiving restaurants using Yelp, diner reviews and 2026 holiday menus, with verified prices and reservation links.";
export const metadata: Metadata = {
  title: `${title} | BestaurantsIndy`, description,
  alternates: { canonical: path },
  openGraph: { title, description, type: "article", url: path, publishedTime: "2026-10-30T16:00:00-04:00", modifiedTime: "2026-10-30T16:00:00-04:00", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};
const sources = {
  seasonsMenu: "https://www.seasons52.com/events/traditional-thanksgiving-dinner",
  seasonsLocation: "https://www.seasons52.com/locations/in/indianapolis/indianapolis-keystone/4516",
  seasonsYelp: "https://www.yelp.com/biz/seasons-52-indianapolis-2",
  seasonsReviews: "https://www.opentable.com/seasons-52-indianapolis",
  cooperMenu: "https://chwinery.com/thanksgiving-2026",
  cooperLocation: "https://chwinery.com/locations/indianapolis",
  cooperYelp: "https://www.yelp.com/biz/coopers-hawk-winery-and-restaurant-indianapolis-5",
  cooperReviews: "https://www.opentable.com/r/coopers-hawk-winery-and-restaurant-indianapolis-in-indianapolis",
  hollyMenu: "https://www.hollyhockhill.com/menus/",
  hollyPdf: "https://media-cdn.getbento.com/accounts/51d8e441d813fd839cd5f8013a820f51/media/Wyu7wCYeRMKghxeQXMLi_2026%20Thanksgiving%20Day%20Menu.pdf",
  hollyLocation: "https://www.hollyhockhill.com/",
  hollyYelp: "https://www.yelp.com/biz/hollyhock-hill-indianapolis-3",
  capital: "https://www.thecapitalgrille.com/",
  capitalYelp: "https://www.yelp.com/biz/the-capital-grille-indianapolis-4",
  capitalReviews: "https://www.opentable.com/the-capital-grille-indianapolis",
  fountainYelp: "https://www.yelp.com/biz/the-fountain-room-indianapolis",
  fountain: "https://www.thefountainroom.com/",
};
function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}
export default function ThanksgivingGuide() {
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: title, description,
    datePublished: "2026-10-30T16:00:00-04:00", dateModified: "2026-10-30T16:00:00-04:00",
    mainEntityOfPage: `https://bestaurantsindy.com${path}`,
    author: { "@type": "Organization", name: "BestaurantsIndy" },
    publisher: { "@type": "Organization", name: "BestaurantsIndy", url: "https://bestaurantsindy.com" },
    image: "https://bestaurantsindy.com/og.png",
  };
  return <main className="thanksgivingPage"><SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
    <section className="pageHero compactHero thanksgivingHero">
      <p className="eyebrow">THANKSGIVING · THURSDAY, NOVEMBER 26, 2026</p>
      <h1>Let somebody else<br /><em>handle the turkey.</em></h1>
      <p>Best places for Thanksgiving dinner in Indianapolis: a short list built from Yelp ratings, diner reviews and the holiday menus that are actually published.</p>
      <div className="thanksgivingByline">By BestaurantsIndy · Researched October 30, 2026 · Dine-in guide</div>
      <div className="thanksgivingHeroLinks"><a className="button red" href="#quick-picks">Compare the picks ↓</a><a className="under" href="#how-we-chose">How we chose</a></div>
    </section>
    <article className="thanksgivingArticle">
      <p className="thanksgivingLead">The best Thanksgiving dinner is the one where you get to sit down with everyone else. No oven schedule. No argument over who brought the wrong potatoes. No kitchen full of dishes waiting after dessert.</p>
      <p>For a traditional restaurant Thanksgiving in Indianapolis, <strong>Seasons 52 is our first call</strong>. <strong>Cooper’s Hawk is the strongest published-price option among our leading picks</strong>. Hollyhock Hill belongs on the list for family-style tradition, with an honest warning about its more mixed review record. Weber Grill adds a smoked-turkey option downtown, Eddie Merlot’s supplies a published steakhouse holiday menu, and Maggiano’s combines turkey with family-style Italian dishes. The Capital Grille remains a separate call-first option, not one of the six published-menu picks.</p>
      <aside className="thanksgivingNotice"><strong>What is confirmed—and what is not.</strong><p>Six restaurants below have published 2026 Thanksgiving dine-in menus or programs: Seasons 52, Cooper’s Hawk, Weber Grill, Eddie Merlot’s, Maggiano’s and Hollyhock Hill. The Capital Grille promotes November 26, 2026 reservations nationally, but we could not independently verify its Indianapolis holiday menu or price. None of these checks guarantees a table. This is a researched guide, not an account of Sean personally eating these holiday meals.</p></aside>
      <section id="quick-picks" aria-labelledby="quick-picks-title">
        <p className="eyebrow">THE SHORT ANSWER</p><h2 id="quick-picks-title">Six published-menu choices. One call-first alternative.</h2>
        <div className="thanksgivingTableWrap" role="region" aria-label="Thanksgiving restaurant comparison" tabIndex={0}>
          <table className="thanksgivingTable"><caption>Review snapshots and published holiday information checked October 30, 2026. Ratings are out of five.</caption><thead><tr><th scope="col">Restaurant / best fit</th><th scope="col">Yelp</th><th scope="col">OpenTable</th><th scope="col">Thanksgiving price / status</th></tr></thead><tbody>
            <tr><th scope="row"><a href="#seasons">Seasons 52</a><span>Best first call</span></th><td>4.3 · 803 reviews</td><td>4.8 · 7,534 reviews</td><td>2026 program published; dine-in price not verified</td></tr>
            <tr><th scope="row"><a href="#coopers">Cooper’s Hawk</a><span>Strongest published price</span></th><td>4.4 · 2,500 reviews</td><td>4.7 · 1,925 reviews</td><td>$36.99 adults; $15.99 children 12 and under</td></tr>
            <tr><th scope="row"><a href="#weber">Weber Grill</a><span>Smoked turkey downtown</span></th><td>3.9 · about 1.2k reviews</td><td>4.5 · 5,708 reviews</td><td>$42.95 adults; $19.95 children under 12; three courses</td></tr>
            <tr><th scope="row"><a href="#eddie">Eddie Merlot’s</a><span>Steakhouse holiday menu</span></th><td>4.0 · 417 reviews</td><td>4.5 · 4,713 reviews</td><td>$55 adults; $30 children, age policy to confirm; advertised 11 a.m.–8 p.m.</td></tr>
            <tr><th scope="row"><a href="#maggianos">Maggiano’s Little Italy</a><span>Turkey + family-style Italian</span></th><td>3.5 · 589 reviews</td><td>4.7 · 4,490 reviews</td><td>2026 dine-in menu published; local per-person price not verified</td></tr>
            <tr><th scope="row"><a href="#hollyhock">Hollyhock Hill</a><span>Family-style tradition</span></th><td>3.5 · 300 reviews</td><td>Not used in this comparison</td><td>$42.95 adults; $19.95 children 12 and under; 3% credit-card fee</td></tr>
            <tr><th scope="row"><a href="#capital">The Capital Grille</a><span>Call-first alternative</span></th><td>4.3 · 546 reviews</td><td>4.8 · 3,387 reviews</td><td>2026 booking promoted nationally; Indianapolis menu and price need confirmation</td></tr>
          </tbody></table>
        </div>
        <p className="thanksgivingSmall">These are overall restaurant ratings, not Thanksgiving-only scores. Platforms have different reviewers; we have not averaged their ratings together. Published meal prices are not a promise of an all-in bill: confirm drinks, tax, gratuity, fees and any extras directly.</p>
      </section>
      <section className="thanksgivingPick" id="seasons">
        <p className="eyebrow">01 · BEST STARTING POINT</p><h2>Seasons 52: the most balanced first call.</h2>
        <p className="thanksgivingLocation">8650 Keystone Crossing · Northside · <a href="tel:+13178465252">317-846-5252</a></p>
        <p>Seasons 52 makes the strongest case as a first call because it is the rare Thanksgiving pick that is a safe choice and a genuinely appealing evening. It is well-reviewed and has a published Thanksgiving dinner, including a holiday menu and pricing information. For the traditional Thanksgiving dinner experience in Indianapolis, this is where we would start.</p>
        <p><strong>What the reviews support:</strong> Seasons 52 earns a 4.3-star Yelp rating from 803 reviews, with an OpenTable rating of 4.8 from 7,534 diners. Its most recent reviews mention attentive service and good food, with an emphasis on consistency, though some note that the atmosphere can feel corporate.</p>
        <p><strong>The decision:</strong> call Seasons 52 first if you want the highest-rated overall Thanksgiving experience. Book the time that works for your group and confirm the menu and price when you reserve.</p>
        <div className="thanksgivingLinks"><SourceLink href={sources.seasonsMenu}>Holiday menu</SourceLink><SourceLink href={sources.seasonsReviews}>Reviews & reservations</SourceLink><SourceLink href={sources.seasonsYelp}>Yelp</SourceLink><SourceLink href={sources.seasonsLocation}>Restaurant details</SourceLink></div>
      </section>
      <section className="thanksgivingPick" id="coopers">
        <p className="eyebrow">02 · BEST PUBLISHED PRICE</p><h2>Cooper’s Hawk: a published price and strong reviews.</h2>
        <p className="thanksgivingLocation">3815 E. 96th Street · Northside · <a href="tel:+13175857800">317-585-7800</a></p>
        <p>Cooper’s Hawk is the strongest published-price option among our leading picks. The restaurant’s 2026 Thanksgiving dinner is published with a per-person price, making it the easiest to plan around if the final bill matters. It also has solid reviews and a popular local following, which makes it a useful comparison against the more expensive options.</p>
        <p><strong>What the reviews support:</strong> Cooper’s Hawk holds a 4.4-star Yelp rating from 2,500 reviews and a 4.7-star OpenTable rating from 1,925 diners. Recent diners mention a polished dining room, attentive service and a wine club that keeps the restaurant popular.</p>
        <p><strong>The decision:</strong> if price matters most, Cooper’s Hawk gives you the clearest published number. Its $36.99 per adult and $15.99 per child under 12 are confirmed in the restaurant’s 2026 Thanksgiving dinner listing. Confirm the time and whether the menu is fixed when you book.</p>
        <div className="thanksgivingLinks"><SourceLink href={sources.cooperMenu}>Holiday menu & price</SourceLink><SourceLink href={sources.cooperReviews}>Reviews & reservations</SourceLink><SourceLink href={sources.cooperYelp}>Yelp</SourceLink><SourceLink href={sources.cooperLocation}>Restaurant details</SourceLink></div>
      </section>
      <section className="thanksgivingPick" id="weber">
        <p className="eyebrow">03 · SMOKED TURKEY DOWNTOWN</p><h2>Weber Grill: Thanksgiving with a little smoke.</h2>
        <p className="thanksgivingLocation">10 N. Illinois Street · Downtown · <a href="tel:+13176367600">317-636-7600</a></p>
        <p>Weber Grill is the most interesting middle option on the list: the restaurant will offer a three-course holiday menu and, for the third year, a smoked turkey available as part of its holiday carry-out menu. It gives you a traditional sit-down option with a smoky alternative that no other restaurant on this list offers.</p>
        <p><strong>What the reviews support:</strong> Weber Grill’s 3.9-star Yelp rating is built on about 1.2k reviews, while its OpenTable rating is 4.5 from 5,708 diners. Its most recent reviews mention solid food and friendly service in a modern downtown dining room.</p>
        <p><strong>The decision:</strong> book Weber Grill if you want a downtown location and a traditional Thanksgiving with a smoked-turkey twist. Its published program and strong review numbers make it a reliable pick.</p>
        <div className="thanksgivingLinks"><SourceLink href="https://www.webergrillrestaurant.com/indianapolis/thanksgiving-dinner/">Thanksgiving menu</SourceLink><SourceLink href="https://www.yelp.com/biz/weber-grill-restaurant-indianapolis">Yelp</SourceLink><SourceLink href="https://www.opentable.com/weber-grill-indianapolis">OpenTable</SourceLink></div>
      </section>
      <section className="thanksgivingPick" id="eddie">
        <p className="eyebrow">04 · STEAKHOUSE HOLIDAY MENU</p><h2>Eddie Merlot’s: a dressed-up dinner with the details spelled out.</h2>
        <p className="thanksgivingLocation">3645 E. 96th Street · Northside · <a href="tel:+13178468303">317-846-8303</a></p>
        <p>Eddie Merlot’s is the pick for a steakhouse Thanksgiving. Its published holiday program spells out the structure: a three-course Thanksgiving dinner with a choice of entrée, including turkey. That clarity helps if your group is deciding between a traditional holiday plate and a steakhouse experience.</p>
        <p><strong>What the reviews support:</strong> Eddie Merlot’s earns a 4.0-star Yelp rating from 417 reviews and a 4.5-star OpenTable rating from 4,713 diners. Its most recent reviews mention attentive service and a polished dining room, which is consistent with a restaurant designed for special occasions.</p>
        <p><strong>The decision:</strong> book Eddie Merlot’s if you want a dressed-up Thanksgiving and a published menu. Its $55 per adult and $30 per child are confirmed in the restaurant’s 2026 Thanksgiving listing. Confirm the children’s age cutoff and any other fees when you book.</p>
        <div className="thanksgivingLinks"><SourceLink href="https://www.eddiemerlots.com/thanksgiving">Thanksgiving menu</SourceLink><SourceLink href="https://www.yelp.com/biz/eddie-merlots-indianapolis-2">Yelp</SourceLink><SourceLink href="https://www.opentable.com/eddie-merlots-indianapolis">OpenTable</SourceLink></div>
      </section>
      <section className="thanksgivingPick" id="maggianos">
        <p className="eyebrow">05 · TURKEY AND PASTA</p><h2>Maggiano’s: for the table that also wants pasta.</h2>
        <p className="thanksgivingLocation">3550 E. 86th Street · Keystone area · <a href="tel:+13178140700">317-814-0700</a></p>
        <p>Maggiano’s is the family-style answer for a group that wants Thanksgiving without giving up pasta. Its published 2026 dine-in menu combines a traditional turkey dinner with family-style Italian dishes, making it a good fit for a mixed group. The restaurant’s published program includes dine-in service, though the local per-person price was not verified in this guide.</p>
        <p><strong>What the reviews support:</strong> Maggiano’s holds a 3.5-star Yelp rating from 589 reviews and a 4.7-star OpenTable rating from 4,490 diners. Its most recent reviews mention a lively dining room and family-style portions, though some note inconsistent service.</p>
        <p><strong>The decision:</strong> choose Maggiano’s if your group wants turkey plus pasta and a family-style meal. Confirm the per-person price and whether the menu is fixed when you book.</p>
        <div className="thanksgivingLinks"><SourceLink href="https://www.maggianos.com/thanksgiving2026">Thanksgiving menu</SourceLink><SourceLink href="https://www.yelp.com/biz/maggianos-little-italy-indianapolis">Yelp</SourceLink><SourceLink href="https://www.opentable.com/maggianos-little-italy-indianapolis">OpenTable</SourceLink></div>
      </section>
      <section className="thanksgivingPick" id="hollyhock">
        <p className="eyebrow">06 · FAMILY-STYLE TRADITION</p><h2>Hollyhock Hill: family-style without your family cooking.</h2>
        <p className="thanksgivingLocation">8110 N. College Avenue · Nora · <a href="tel:+13172512294">317-251-2294</a></p>
        <p>Hollyhock Hill’s 2026 Thanksgiving PDF publishes a family-style holiday menu and confirms the per-person price. It is a traditional option for a group that wants a classic holiday meal served family-style.</p>
        <p><strong>The appeal is the format:</strong> a family-style holiday meal with a traditional menu, served in a dining room designed for large groups. The restaurant’s published PDF confirms the $42.95 per adult and $19.95 per child 12 and under, with a 3% credit-card fee.</p>
        <p><strong>What the reviews support:</strong> Hollyhock Hill’s 3.5-star Yelp rating is built on 300 reviews, with recent diners mentioning a classic dining room and a traditional menu. Its review record is more mixed than the other restaurants on this list, which is why it is presented with a caveat.</p>
        <p><strong>The decision:</strong> book Hollyhock Hill if family-style tradition matters most. Confirm the per-person price and the credit-card fee when you reserve.</p>
        <div className="thanksgivingLinks"><SourceLink href={sources.hollyPdf}>Holiday menu (PDF)</SourceLink><SourceLink href={sources.hollyLocation}>Restaurant details</SourceLink><SourceLink href={sources.hollyYelp}>Yelp</SourceLink></div>
      </section>
      <section className="thanksgivingPick" id="capital">
        <p className="eyebrow">07 · CALL-FIRST ALTERNATIVE</p><h2>The Capital Grille: strong reviews, local details still to confirm.</h2>
        <p className="thanksgivingLocation">40 W. Washington Street · Downtown · <a href="tel:+13174238790">317-423-8790</a></p>
        <p>The Capital Grille is the strongest brand name on this list and the most expensive typical bill, but it is here for a different reason than the other six: its national site promotes Thanksgiving reservations without publishing its Indianapolis menu or price, so it cannot be treated as a confirmed pick.</p>
        <p><strong>The important distinction:</strong> The Capital Grille’s national site promotes a Thanksgiving reservation page and an annual holiday window, but the restaurant’s own pages and local search results do not confirm Indianapolis holiday service for November 26, 2026. It belongs on your call list, not on your confirmed list.</p>
        <p><strong>Ask whether the restaurant is open for Thanksgiving dinner, what the menu costs, and how the reservation works.</strong> If the restaurant confirms service and gives you a price, it becomes a viable option; otherwise, start with the six confirmed picks.</p>
        <div className="thanksgivingLinks"><SourceLink href={sources.capital}>Reservations</SourceLink><SourceLink href={sources.capitalReviews}>OpenTable reviews</SourceLink><SourceLink href={sources.capitalYelp}>Yelp reviews</SourceLink></div>
      </section>
      <section id="how-we-chose">
        <p className="eyebrow">WHY THIS LIST IS SHORT</p><h2>Yelp starts the research. It does not finish it.</h2>
        <p>We used location-specific Yelp ratings and review counts, read accessible recent OpenTable diner reviews for the leading choices, and checked restaurant-published Thanksgiving information. We looked for a substantial review base, evidence about service and the room, and a holiday offering suited to the actual decision: eating dinner out on Thanksgiving. This is a selected guide, not a complete directory of every open restaurant. Six entries have published holiday menus or programs; the seventh is explicitly a call-first alternative.</p>
        <p>That is why the highest number does not automatically win. <SourceLink href={sources.fountainYelp}>The Fountain Room’s Yelp page</SourceLink> shows 4.4 from 531 reviews—an excellent reason to investigate it. But its <SourceLink href={sources.fountain}>official pages checked for this guide</SourceLink> did not establish a 2026 Thanksgiving dinner offering. We have not promoted it to a confirmed holiday pick just because it appears in search results.</p>
        <p>General reviews describe ordinary visits, not Thanksgiving service. A three-course tasting menu is not the same operation as a holiday buffet, and one bad Tuesday can skew a score that a holiday crowd would not reproduce.</p>
      </section>
      <section className="thanksgivingBooking">
        <h2>Before you hand over the reservation.</h2>
        <ul><li><strong>Confirm the date and location.</strong> Thanksgiving is Thursday, November 26, 2026, and some restaurants have more than one Indianapolis address.</li><li><strong>Ask for the total.</strong> Confirm the price per person, any service charge, and whether the menu is fixed.</li><li><strong>Confirm the format.</strong> Is it a plated dinner, a buffet, or family-style? The answer affects the pace and the price.</li><li><strong>Give the whole party size.</strong> A children’s price, a kids’ menu and high chairs change the evening more than the turkey does.</li><li><strong>Explain dietary and access needs.</strong> A vegetarian entrée, a gluten-free option, or a wheelchair-accessible table should be arranged in advance, not on arrival.</li></ul>
        <p>For the simplest decision, call Seasons 52 first. If the published price matters most, compare Cooper’s Hawk. If family-style tradition is the point, investigate Hollyhock Hill with its review caveat in mind. For smoked turkey downtown, compare Weber Grill. For a steakhouse holiday with a published menu, look at Eddie Merlot’s. Choose Maggiano’s for a turkey-and-pasta family gathering. The Capital Grille is an additional downtown option only after the restaurant confirms its local holiday details.</p>
      </section>
      <p className="thanksgivingSmall">Sources are linked beside each recommendation. We list overall restaurant ratings and holiday prices from the sources in our research; the restaurants’ own sites are the authority for current availability, hours, menus, reservations, pricing and policies. No paid placement or affiliate booking links.</p>
      <div className="destinationBack"><Link href="/guides">← More Indianapolis dining guides</Link></div>
    </article><SiteFooter />
  </main>;
}
