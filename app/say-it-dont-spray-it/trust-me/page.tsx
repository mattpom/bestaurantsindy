import Link from "next/link";
import { SiteHeader, SiteFooter } from "../../../components/SiteChrome";
import { ArticleJsonLd } from "../../../components/JsonLd";

export const metadata = {
  title: "Trust Me | BestaurantsIndy",
  description:
    "Steak 'n Shake was written off. Then it went back to beef tallow fries and grass-fed beef, and now it is better than Shake Shack. Sean says it is craveable.",
  alternates: { canonical: "/say-it-dont-spray-it/trust-me" },
  openGraph: {
    title: "Trust Me",
    description:
      "Steak 'n Shake was written off. Then it went back to beef tallow fries and grass-fed beef, and now it is better than Shake Shack. Sean says it is craveable.",
    type: "article",
    publishedTime: "2026-12-23T16:00:00-05:00",
    authors: ["Sean Matthews"],
    images: ["https://bestaurantsindy.com/steak-n-shake-meal.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trust Me",
    description:
      "Steak 'n Shake was written off. Then it went back to beef tallow fries and grass-fed beef, and now it is better than Shake Shack. Sean says it is craveable.",
    images: ["https://bestaurantsindy.com/steak-n-shake-meal.jpg"],
  },
};
export default function Page() {
  return (
    <main>
      <SiteHeader />
      <ArticleJsonLd
        headline="Trust Me"
        description={metadata.description}
        path={metadata.alternates.canonical}
        image="https://bestaurantsindy.com/steak-n-shake-meal.jpg"
      />
      <article className="articlePage opinionArticle">
        <div className="articleHead">
          <p className="eyebrow">SAY IT, DON&rsquo;T SPRAY IT &middot; ONE MAN&rsquo;S OPINION</p>
          <h1>Trust Me</h1>
          <p className="opinionDeck">
            The chain everyone wrote off went back to tallow fries and grass-fed beef &mdash; and now it&rsquo;s better than the premium chain it inspired.
          </p>
          <div className="opinionByline">
            <img src="/sean-profile-blue.png" alt="Sean Matthews" />
            <div>
              <span>OPINION BY</span>
              <strong>Sean Matthews</strong>
            </div>
          </div>
          <p>
            <time dateTime="2026-12-23">December 23, 2026</time>
          </p>
        </div>
        <div className="articleBody">
          <img
            src="/steak-n-shake-meal.jpg"
            alt="A Steak ’n Shake Double Steakburger with cheese, small tallow fries, and a root beer"
            style={{ width: "100%", borderRadius: "12px", marginBottom: "2rem" }}
          />
          <p>
            For a while there, Steak &rsquo;n Shake looked finished. This is a chain founded in 1934 that had 626 restaurants in 2018 and was down to about 400 by last year. It flirted with bankruptcy in 2021, took away the servers, and put in kiosks. Most people I know had quietly written it off.
          </p>
          <p>Then the chain did something nobody expected. It started spending money on the food.</p>
          <p>
            In March 2025 the fries &mdash; the tots, the onion rings, all of it &mdash; went back to 100% beef tallow, the way fries used to be cooked before everybody switched to vegetable oil. This past June, every Steakburger went to 100% grass-fed, grass-finished beef. The butter is Grade A Wisconsin butter. The bottled Coke is cane sugar again. They even took the microwaves out.
          </p>
          <p>
            And it&rsquo;s working. Same-store sales rose 10.2% in 2025, the chain&rsquo;s best year since 1992, and they kept climbing into 2026. That&rsquo;s not nostalgia. That&rsquo;s people tasting the difference.
          </p>
          <p>
            I ran through the drive-thru today and got what I always get: a Double Steakburger with cheese &mdash; ketchup, mustard, lettuce, pickles, onion &mdash; the small tallow fries, and a root beer. The burger tastes like beef again. The fries taste like fries did when I was a kid, crisp and rich in a way vegetable oil never managed.
          </p>
          <p>I&rsquo;ll say it plainly: right now, it&rsquo;s better than Shake Shack.</p>
          <p>
            And there&rsquo;s a joke in that. Shake Shack exists because of Steak &rsquo;n Shake. Danny Meyer grew up in St. Louis spending his weekend nights as a teenager at Steak &rsquo;n Shake &mdash; he has said so himself, plenty of times. When he built Shake Shack in New York, the idea was the burger of his youth with a fine-dining polish on it, and a premium price to match. For twenty years, if you wanted the upgraded Steak &rsquo;n Shake, that&rsquo;s where you went.
          </p>
          <p>You don&rsquo;t have to anymore. The original upgraded itself.</p>
          <p>
            Here&rsquo;s the part that matters: they did all of this and kept it a fast-food meal at a fast-food price. Grass-fed beef and tallow fries usually show up at places that charge you twenty dollars for the privilege. Steak &rsquo;n Shake just put them in a paper bag.
          </p>
          <p className="verdict">
            <strong>Sean says it&rsquo;s craveable.</strong>
          </p>
          <p>
            An Indianapolis-based chain, written off five years ago, is now serving some of the best fast food in the city &mdash; because it decided the ingredients were the whole point. Trust me. Go taste it.
          </p>
        </div>
        <div className="articleFooter">
          <Link href="/say-it-dont-spray-it/">&larr; Back to Say It, Don&rsquo;t Spray It</Link>
          <Link href="/">&larr; Back to the home page</Link>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
