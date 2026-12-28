import Link from "next/link";
import { SiteHeader, SiteFooter } from "../../components/SiteChrome";

export const metadata = {
  alternates: { canonical: "https://bestaurantsindy.com/say-it-dont-spray-it" },
  title: "Say It, Don’t Spray It | RestaurantsIndy",
  description:
    "One man’s opinion, one restaurant at a time. Sean Matthews says what he thinks about Indianapolis restaurants — the good, the bad, and the overrated.",
};

export default function Page() {
  return (
    <main>
      <SiteHeader />
      <section className="opinionPage">
        <div className="opinionHead">
          <p className="eyebrow">BLOG</p>
          <h1>Say It, Don&rsquo;t Spray It</h1>
          <p className="opinionTagline">One man&rsquo;s opinion, one restaurant at a time.</p>
          <p className="intro">
            I&rsquo;ve written about restaurants for years, and I&rsquo;ve eaten at most of the places in this city. This is where I say what I
            actually think — the good, the bad, and the overrated. No PR, no free meals, no holding back.
          </p>
        </div>
        <div className="opinionGrid">
          <article className="opinionCard">
            <span>CHAIN RESTAURANTS &middot; ONE MAN&rsquo;S OPINION &middot; THE LATEST OPINION</span>
            <h2>
              <Link href="/say-it-dont-spray-it/trust-me">Trust Me</Link>
            </h2>
            <p>
              The chain everyone wrote off went back to tallow fries and grass-fed beef &mdash; and now it&rsquo;s better than the premium
              chain it inspired.
            </p>
            <Link href="/say-it-dont-spray-it/trust-me" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>SAUCES</span>
            <h2>
              <Link href="/say-it-dont-spray-it/st-elmo-cocktail-sauce-too-hot">St. Elmo&rsquo;s Cocktail Sauce Is Too Hot</Link>
            </h2>
            <p>
              St. Elmo&rsquo;s cocktail sauce is good. It is also, objectively, too hot. Sean explains why he&rsquo;s been saying so for years
              &mdash; and why he keeps ordering it anyway.
            </p>
            <Link href="/say-it-dont-spray-it/st-elmo-cocktail-sauce-too-hot" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>ONE MAN&rsquo;S OPINION &middot; LOCAL CHAINS</span>
            <h2>
              <Link href="/say-it-dont-spray-it/portillos-italian-beef">Portillo&rsquo;s Italian Beef Is Great. The Rest? Fine.</Link>
            </h2>
            <p>
              The beef is the star, the fries are fine, and the hot dog is a solid backup plan. Sean ranks the Portillo&rsquo;s menu the
              way it actually is.
            </p>
            <Link href="/say-it-dont-spray-it/portillos-italian-beef" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>CHAINS &middot; FAST FOOD</span>
            <h2>
              <Link href="/say-it-dont-spray-it/five-guys-is-expensive">Five Guys Is Too Expensive for What It Is</Link>
            </h2>
            <p>
              It&rsquo;s a good burger. It is not a twenty-dollar burger. Sean does the math on Five Guys and finds the value missing.
            </p>
            <Link href="/say-it-dont-spray-it/five-guys-is-expensive" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>ONE MAN&rsquo;S OPINION &middot; FINE DINING</span>
            <h2>
              <Link href="/say-it-dont-spray-it/the-server-who-doesnt-eat-sushi">The Server Who Doesn&rsquo;t Eat Sushi</Link>
            </h2>
            <p>
              She&rsquo;s worked at a sushi bar for six years and never once eaten the fish. Sean finds out why &mdash; and what she eats
              instead.
            </p>
            <Link href="/say-it-dont-spray-it/the-server-who-doesnt-eat-sushi" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>ONE MAN&rsquo;S OPINION &middot; INDY</span>
            <h2>
              <Link href="/say-it-dont-spray-it/the-best-indy-restaurant-nobody-knows">The Best Indy Restaurant Nobody Knows About</Link>
            </h2>
            <p>
              It&rsquo;s not downtown, it&rsquo;s not on any list, and the dining room seats about twenty people. Sean tells you where it is
              &mdash; and what to order.
            </p>
            <Link href="/say-it-dont-spray-it/the-best-indy-restaurant-nobody-knows" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>ONE MAN&rsquo;S OPINION &middot; FOOD TRENDS</span>
            <h2>
              <Link href="/say-it-dont-spray-it/hot-honey-everything">Hot Honey on Everything Needs to Stop</Link>
            </h2>
            <p>
              It was good on pizza. Then it showed up on wings, on fried chicken, on ice cream. Sean calls time on the hot honey
              takeover.
            </p>
            <Link href="/say-it-dont-spray-it/hot-honey-everything" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
          <article className="opinionCard">
            <span>ONE MAN&rsquo;S OPINION &middot; TAKEOUT</span>
            <h2>
              <Link href="/say-it-dont-spray-it/takeout-is-a-scam">Takeout Is a Scam and We All Know It</Link>
            </h2>
            <p>
              The fees, the cold fries, the bag that costs four dollars. Sean breaks down why ordering in has quietly become the worst
              deal in dining.
            </p>
            <Link href="/say-it-dont-spray-it/takeout-is-a-scam" className="opinionLink">
              Read Sean&rsquo;s take &rarr;
            </Link>
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
