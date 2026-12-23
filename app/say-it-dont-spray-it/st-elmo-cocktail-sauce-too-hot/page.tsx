import { SiteHeader, SiteFooter } from "../../../components/SiteChrome";
import { ArticleJsonLd } from "../../../components/JsonLd";
export const metadata = {
  title: "I’m Saying It Out Loud: St. Elmo’s Cocktail Sauce Is Too Hot | BestaurantsIndy",
  description: "Sean Matthews on St. Elmo’s famous cocktail sauce: a sauce is supposed to accompany the shrimp, and this one replaces it.",
  alternates: { canonical: "/say-it-dont-spray-it/st-elmo-cocktail-sauce-too-hot" },
  openGraph: { title: "I’m Saying It Out Loud: St. Elmo’s Cocktail Sauce Is Too Hot", description: "A sauce is supposed to accompany the shrimp. This one replaces it.", type: "article", publishedTime: "2026-12-23T00:30:00-05:00", authors: ["Sean Matthews"], images: ["/st-elmo-shrimp-cocktail.jpg"] },
  twitter: { card: "summary_large_image", title: "I’m Saying It Out Loud: St. Elmo’s Cocktail Sauce Is Too Hot", description: "A sauce is supposed to accompany the shrimp. This one replaces it.", images: ["/st-elmo-shrimp-cocktail.jpg"] }
};
export default function Page() { return <main><SiteHeader/><ArticleJsonLd headline="I’m Saying It Out Loud: St. Elmo’s Cocktail Sauce Is Too Hot" description={metadata.description} path={metadata.alternates.canonical} image="/st-elmo-shrimp-cocktail.jpg"/><article className="articlePage opinionArticle"><div className="articleHead">
<p className="eyebrow">SAY IT, DON&apos;T SPRAY IT • ONE MAN&apos;S OPINION</p>
<h1>I’m Saying It Out Loud: St.&nbsp;Elmo’s Cocktail Sauce Is Too Hot</h1><p className="opinionDeck">A sauce is supposed to accompany the shrimp. This one replaces it.</p>
<div className="opinionByline"><img src="/sean-profile-blue.png" alt="Sean Matthews"/><div><span>OPINION BY</span><strong>Sean Matthews</strong></div></div>
<p><time dateTime="2026-12-23">December 23, 2026</time></p></div>
<img className="articleImage" style={{marginTop: 60}} src="/st-elmo-shrimp-cocktail.jpg" alt="The St. Elmo shrimp cocktail at Harry & Izzy's, the shrimp buried under the cocktail sauce" />
<div className="articleBody">
<p>The shrimp is under there somewhere. That's my shrimp cocktail at Harry & Izzy's — I captioned the photo "Where's the shrimp?" I'm still asking.</p>
<h2>The sacred sauce</h2>
<p>I know what I’m risking here. In Indianapolis, St. Elmo’s cocktail sauce is a rite of passage. You <a href="/guides/take-the-visitors">take the visitors</a>, you watch their eyes water, and everybody goes home with a story.</p>
<p>Harry & Izzy's serves the same St. Elmo sauce — same owners, same recipe — and it lands on the table exactly like this: a mound. They call it world famous, and the heat is the fame. Nobody can claim they weren't warned.</p>
<p>It’s still too much.</p>
<h2>A sauce has one job</h2>
<p>Sauces and toppings are supposed to be accompaniments. Butter does that job perfectly on steak. A sauce should enhance the flavor of the main ingredient, not take over completely.</p>
<p>That means this cocktail sauce should make the shrimp taste better. Instead, it makes the shrimp taste like the sauce.</p>
<h2>Where did the shrimp go?</h2>
<p>Think of <a href="/guides/best-shrimp-cocktail-indianapolis">the best shrimp cocktail in Indianapolis</a> as a test. Dip a shrimp in this and all you taste is cocktail sauce. No shrimp, no sweetness, no ocean — just fire.</p>
<p>So why bother with the shrimp? Put this sauce on a saltine and you'd have the same experience for a lot less money. At that point, the shrimp is just a spoon.</p>
<h2>But the heat is the point</h2>
<p>For plenty of people, it is. If you’re chasing that horseradish hit, this sauce delivers, and I won’t talk you out of it.</p>
<h2>The verdict</h2>
<p>This sauce isn’t an accompaniment. It becomes the meal. The shrimp didn’t want to be in that dish. It wanted to be on the plate, and it didn’t want to share the spotlight with the sauce.</p>
<p><strong>SEAN’S VERDICT: TOO HOT. LET THE SHRIMP TALK.</strong></p>
<p><strong>St. Elmo Steak House</strong> · 127 S Illinois St, Indianapolis, IN 46225</p>
<aside><strong>Sean’s rule: the blindfold test</strong><p>Close your eyes and take a bite. If you can’t tell it’s shrimp, the sauce is doing too much.</p></aside>
</div><p><a href="/say-it-dont-spray-it">More from Say It, Don’t Spray It</a></p></article><SiteFooter /></main>; }
