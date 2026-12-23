import { SiteHeader, SiteFooter } from "../../../components/SiteChrome";
import { ArticleJsonLd } from "../../../components/JsonLd";
export const metadata = {
 title: "Unpopular Opinion: St. Elmo’s Cocktail Sauce Is Too Hot | BestaurantsIndy",
 description: "Sean Matthews on St. Elmo’s famous cocktail sauce: a sauce is supposed to accompany the shrimp, and this one replaces it.",
 alternates: { canonical: "/say-it-dont-spray-it/st-elmo-cocktail-sauce-too-hot" },
 openGraph: { title: "Unpopular Opinion: St. Elmo’s Cocktail Sauce Is Too Hot", description: "A sauce is supposed to accompany the shrimp. This one replaces it.", type: "article", publishedTime: "2026-12-23T00:30:00-05:00", authors: ["Sean Matthews"], images: ["/st-elmo-cocktail-sauce.jpg"] },
 twitter: { card: "summary_large_image", title: "Unpopular Opinion: St. Elmo’s Cocktail Sauce Is Too Hot", description: "A sauce is supposed to accompany the shrimp. This one replaces it.", images: ["/st-elmo-cocktail-sauce.jpg"] }
};
export default function Page() { return <main><SiteHeader/><ArticleJsonLd headline="Unpopular Opinion: St. Elmo’s Cocktail Sauce Is Too Hot" description={metadata.description} path={metadata.alternates.canonical} image="/st-elmo-cocktail-sauce.jpg"/><article className="articlePage opinionArticle"><div className="articleHead">
<p className="eyebrow">SAY IT, DON&apos;T SPRAY IT · ONE MAN&apos;S OPINION</p>
<h1>Unpopular Opinion: St.&nbsp;Elmo’s Cocktail Sauce Is Too Hot</h1><p className="opinionDeck">A sauce is supposed to accompany the shrimp. This one replaces it.</p>
<div className="opinionByline"><img src="/sean-profile-blue.png" alt="Sean Matthews"/><div><span>OPINION BY</span><strong>Sean Matthews</strong></div></div>
<p><time dateTime="2026-12-23">December 23, 2026</time></p></div>
<img className="articleImage" style={{marginTop: 60}} src="/st-elmo-cocktail-sauce.jpg" alt="A jar of St. Elmo cocktail sauce and a dish of shrimp in front of a red fire extinguisher"/>
<div className="articleBody">
<p>Yes, that is a fire extinguisher next to my shrimp cocktail. I stand by it.</p>
<h2>The sacred jar</h2>
<p>I know what I’m risking here. In Indianapolis, St. Elmo’s cocktail sauce is a rite of passage. You <a href="/guides/take-the-visitors">take the visitors</a>, you watch their eyes water, and everybody goes home with a story.</p>
<p>You don’t need a reservation to try it, either. The sauce is sold by the jar at Kroger, The Fresh Market, and other grocery stores in the area.</p>
<p>This round was at home, straight from the jar. But I’ve had the exact same experience at St. Elmo and at Harry &amp; Izzy’s.</p>
<p>The label on the jar says “World Famous.” It also says “Very Spicy.” Nobody can claim they weren’t warned.</p>
<p>It’s still too much.</p>
<h2>A sauce has one job</h2>
<p>I always thought sauces and toppings were supposed to be accompaniments. Butter does that job for lobster. Lemon does it for fish. You notice them, and you still know what you’re eating.</p>
<p>A sauce is the backup singer. It should make the lead sound better. It should not grab the microphone.</p>
<h2>Where did the shrimp go?</h2>
<p>Dip a shrimp in this and all you taste is cocktail sauce. Shrimp is sweet and delicate, and here it never has a chance.</p>
<p>So why bother with the shrimp? Or the crab meat? Put this sauce on a saltine and you’d have the same experience for a lot less money. At that point, the seafood is just a spoon.</p>
<h2>But the heat is the point</h2>
<p>For plenty of people, it is. If you’re chasing that horseradish hit, this jar delivers, and I won’t talk you out of it. But then admit what you came for. You didn’t want shrimp cocktail. You wanted sauce.</p>
<h2>The verdict</h2>
<p>This sauce isn’t an accompaniment. It becomes the show, and that’s not what I’m looking for in a good sauce. When I order shrimp, I want to taste shrimp.</p>
<p><strong>SEAN’S VERDICT: TOO HOT. LET THE SHRIMP TALK.</strong></p>
<p><strong>St. Elmo Steak House</strong> · 127 S Illinois St, Indianapolis, IN 46225 · <a href="https://www.stelmos.com/">stelmos.com</a></p>
<aside><strong>Sean’s rule: the blindfold test</strong><p>Close your eyes and take a bite. If you can’t tell what’s under the sauce, it isn’t a sauce anymore. It’s the meal.</p></aside>
<p><a href="/say-it-dont-spray-it">More from Say It, Don’t Spray It →</a></p>
</div></article><SiteFooter/></main>; }
